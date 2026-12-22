import websocket
import uuid
import json
import urllib.request
import urllib.parse
import random
from PIL import Image
import io
import os
from dotenv import load_dotenv

load_dotenv()


def _fit_size(value):
    # Qwen-Image produces garbage below ~512px and needs multiples of 16.
    return min(1536, max(512, round(value / 16) * 16))


def _is_link(value):
    return isinstance(value, list) and len(value) == 2 and isinstance(value[1], int)


def _upstream(workflow, start_id, predicate, what):
    seen, stack = set(), [start_id]
    while stack:
        node_id = stack.pop()
        if node_id in seen or node_id not in workflow:
            continue
        seen.add(node_id)
        node = workflow[node_id]
        if predicate(node):
            return node
        stack.extend(v[0] for v in node["inputs"].values() if _is_link(v))
    raise ValueError(f"workflow.json: could not find the {what} node upstream of the KSampler")


def find_targets(workflow):
    """Locate the editable nodes by graph structure so re-exported workflows with renumbered IDs keep working."""
    sampler = next((n for n in workflow.values() if n.get("class_type") == "KSampler"), None)
    if sampler is None:
        raise ValueError("workflow.json: no KSampler node found")

    def is_text_encode(node):
        return node.get("class_type") == "CLIPTextEncode"

    def has_size(node):
        return "width" in node["inputs"] and "height" in node["inputs"]

    inputs = sampler["inputs"]
    return {
        "sampler": sampler,
        "positive": _upstream(workflow, inputs["positive"][0], is_text_encode, "positive prompt"),
        "negative": _upstream(workflow, inputs["negative"][0], is_text_encode, "negative prompt"),
        "latent": _upstream(workflow, inputs["latent_image"][0], has_size, "latent size"),
    }


class ComfyClient:
    def __init__(self):
        self.server_address = os.getenv('COMFYUI_SERVER_ADDRESS', 'localhost:8188')
        self.client_id = str(uuid.uuid4())
        self.ws = None

    def connect(self):
        self.ws = websocket.WebSocket()
        ws_url = f"ws://{self.server_address}/ws?clientId={self.client_id}"
        self.ws.connect(ws_url)

    def close(self):
        if self.ws:
            self.ws.close()

    def queue_prompt(self, prompt):
        p = {"prompt": prompt, "client_id": self.client_id}
        data = json.dumps(p).encode('utf-8')
        req = urllib.request.Request(f"http://{self.server_address}/prompt", data=data)
        return json.loads(urllib.request.urlopen(req).read())

    def get_image(self, filename, subfolder, folder_type):
        data = {"filename": filename, "subfolder": subfolder, "type": folder_type}
        url_values = urllib.parse.urlencode(data)
        with urllib.request.urlopen(f"http://{self.server_address}/view?{url_values}") as response:
            return response.read()

    def get_history(self, prompt_id):
        with urllib.request.urlopen(f"http://{self.server_address}/history/{prompt_id}") as response:
            return json.loads(response.read())

    def get_images(self, prompt):
        prompt_id = self.queue_prompt(prompt)['prompt_id']
        output_images = {}
        
        while True:
            out = self.ws.recv()
            if isinstance(out, str):
                message = json.loads(out)
                if message['type'] == 'executing':
                    data = message['data']
                    if data['node'] is None and data['prompt_id'] == prompt_id:
                        break
            else:
                continue

        history = self.get_history(prompt_id)[prompt_id]
        for node_id in history['outputs']:
            node_output = history['outputs'][node_id]
            if 'images' in node_output:
                images_output = []
                for image in node_output['images']:
                    image_data = self.get_image(image['filename'], image['subfolder'], image['type'])
                    images_output.append(image_data)
                output_images[node_id] = images_output

        return output_images

    def generate(self, positive_prompt, negative_prompt, steps=4, width=512, height=512):
        steps = max(4, min(50, steps))
        width, height = _fit_size(width), _fit_size(height)
        try:
            self.connect()
            
            # Load workflow
            # Assuming workflow.json is in the parent directory or same directory
            # Adjust path as necessary. Since we are in backend/, and workflow is in root
            workflow_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "workflow.json")
            
            with open(workflow_path, "r", encoding="utf-8") as f:
                workflow = json.load(f)

            targets = find_targets(workflow)
            targets["positive"]["inputs"]["text"] = positive_prompt
            targets["negative"]["inputs"]["text"] = negative_prompt
            targets["sampler"]["inputs"]["steps"] = steps
            targets["latent"]["inputs"]["width"] = width
            targets["latent"]["inputs"]["height"] = height

            seed = random.randint(1, 1000000000)
            targets["sampler"]["inputs"]["seed"] = seed

            images = self.get_images(workflow)
            
            saved_files = []
            output_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "outputs")
            os.makedirs(output_dir, exist_ok=True)

            for node_id in images:
                for image_data in images[node_id]:
                    image = Image.open(io.BytesIO(image_data))
                    filename = f"{node_id.replace(':', '_')}-{seed}.png"
                    filepath = os.path.join(output_dir, filename)
                    image.save(filepath)
                    saved_files.append(filename)

            return saved_files

        finally:
            self.close()
