import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  Sparkles, 
  Loader2, 
  Download, 
  Wand2, 
  ImagePlus,
  ChevronDown,
  X,
  ZoomIn,
  AlertCircle
} from 'lucide-react';

const LogoGenerator = () => {
  const [positivePrompt, setPositivePrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('blur, low quality, watermark, text, signature');
  const [steps, setSteps] = useState(4);
  const [width, setWidth] = useState(512);
  const [height, setHeight] = useState(512);
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const handleGenerate = async () => {
    if (!positivePrompt.trim()) {
      setError('Please describe your logo first.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          positive_prompt: positivePrompt,
          negative_prompt: negativePrompt,
          steps: parseInt(steps),
          width: parseInt(width),
          height: parseInt(height),
        }),
      });
      
      if (!response.ok) throw new Error('Failed to generate');
      
      const data = await response.json();
      const newImages = data.images.map(url => `${url}`);
      setGeneratedImages(prev => [...newImages, ...prev]);
    } catch (err) {
      console.error(err);
      setError('Failed to connect to the generator. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // Particle component for background
  const Particle = ({ delay, duration, size }) => (
    <motion.div
      style={{
        position: 'absolute',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.8) 0%, rgba(236, 72, 153, 0.4) 100%)',
        filter: 'blur(2px)',
        pointerEvents: 'none',
      }}
      animate={{
        y: [-20, -40, -60, -40, -20],
        x: [-10, 10, -5, 15, -10],
        scale: [1, 1.2, 0.8, 1.1, 1],
        opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut",
      }}
    />
  );

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem 1rem',
    },
    particleContainer: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 1,
    },
    orb1: {
      position: 'absolute',
      top: '20%',
      left: '-15%',
      width: '30rem',
      height: '30rem',
      background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
      borderRadius: '50%',
      filter: 'blur(100px)',
      animation: 'pulse 4s ease-in-out infinite',
    },
    orb2: {
      position: 'absolute',
      bottom: '20%',
      right: '-15%',
      width: '30rem',
      height: '30rem',
      background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
      borderRadius: '50%',
      filter: 'blur(100px)',
      animation: 'pulse 4s ease-in-out infinite 2s',
    },
    orb3: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '50rem',
      height: '50rem',
      background: 'radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, transparent 70%)',
      borderRadius: '50%',
      filter: 'blur(120px)',
      animation: 'pulse 5s ease-in-out infinite 1s',
    },
    content: {
      position: 'relative',
      zIndex: 10,
      maxWidth: '100rem',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem',
    },
    iconWrapper: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '1.5rem',
    },
    iconBg: {
      position: 'relative',
      padding: '1.25rem',
      borderRadius: '1.25rem',
      background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
      boxShadow: '0 25px 50px rgba(139, 92, 246, 0.4), 0 0 80px rgba(236, 72, 153, 0.2)',
    },
    title: {
      fontSize: 'clamp(3rem, 8vw, 5.5rem)',
      fontWeight: '900',
      background: 'linear-gradient(90deg, #a78bfa 0%, #ec4899 50%, #60a5fa 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      marginBottom: '1rem',
      letterSpacing: '-0.03em',
      textShadow: '0 0 80px rgba(139, 92, 246, 0.5)',
      filter: 'drop-shadow(0 0 30px rgba(236, 72, 153, 0.3))',
    },
    subtitle: {
      fontSize: '1.25rem',
      color: '#cbd5e1',
      maxWidth: '48rem',
      margin: '0 auto',
      fontWeight: '400',
      lineHeight: '1.6',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '2rem',
      '@media (min-width: 1024px)': {
        gridTemplateColumns: '2fr 3fr',
      },
    },
    panel: {
      background: 'rgba(30, 41, 59, 0.4)',
      backdropFilter: 'blur(30px)',
      borderRadius: '2rem',
      padding: '2.5rem',
      border: '1px solid rgba(148, 163, 184, 0.15)',
      boxShadow: '0 25px 70px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
    },
    panelGlow: {
      background: 'rgba(30, 41, 59, 0.4)',
      backdropFilter: 'blur(30px)',
      borderRadius: '2rem',
      padding: '2.5rem',
      border: '2px solid rgba(139, 92, 246, 0.3)',
      boxShadow: '0 25px 70px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 40px rgba(139, 92, 246, 0.3)',
      animation: 'rainbow-glow 6s ease-in-out infinite',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
    },
    label: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#e2e8f0',
      fontWeight: '600',
      marginBottom: '0.875rem',
      fontSize: '1rem',
    },
    input: {
      width: '90%',
      background: 'rgba(15, 23, 42, 0.7)',
      border: '2px solid rgba(148, 163, 184, 0.2)',
      borderRadius: '1rem',
      padding: '1.125rem 1.25rem',
      color: '#f1f5f9',
      fontSize: '1rem',
      outline: 'none',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      fontFamily: 'inherit',
    },
    textarea: {
      width: '90%',
      background: 'rgba(15, 23, 42, 0.7)',
      border: '2px solid rgba(148, 163, 184, 0.2)',
      borderRadius: '1rem',
      padding: '1.125rem 1.25rem',
      color: '#f1f5f9',
      fontSize: '1rem',
      outline: 'none',
      resize: 'none',
      height: '9rem',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      fontFamily: 'inherit',
      lineHeight: '1.6',
    },
    button: {
      width: '100%',
      padding: '1.25rem 1.75rem',
      background: 'linear-gradient(90deg, #8b5cf6 0%, #ec4899 50%, #3b82f6 100%)',
      border: 'none',
      borderRadius: '1rem',
      color: 'white',
      fontWeight: '700',
      fontSize: '1.125rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.875rem',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 10px 35px rgba(139, 92, 246, 0.4)',
      position: 'relative',
      overflow: 'hidden',
    },
    advancedButton: {
      background: 'none',
      border: 'none',
      color: '#94a3b8',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.75rem 0',
      fontSize: '0.95rem',
      fontWeight: '600',
      transition: 'color 0.3s ease',
    },
    advancedGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '1rem',
      marginTop: '1.5rem',
    },
    smallInput: {
      width: '80%',
      background: 'rgba(15, 23, 42, 0.7)',
      border: '2px solid rgba(148, 163, 184, 0.2)',
      borderRadius: '0.75rem',
      padding: '0.875rem',
      color: '#f1f5f9',
      fontSize: '0.95rem',
      textAlign: 'center',
      outline: 'none',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    errorBox: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '0.875rem',
      padding: '1.125rem',
      background: 'rgba(239, 68, 68, 0.15)',
      border: '2px solid rgba(239, 68, 68, 0.4)',
      borderRadius: '1rem',
      color: '#fca5a5',
      fontSize: '0.95rem',
    },
    galleryHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '2rem',
    },
    galleryTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.875rem',
      fontSize: '1.75rem',
      fontWeight: '700',
      color: '#f1f5f9',
    },
    badge: {
      padding: '0.625rem 1.125rem',
      background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(236, 72, 153, 0.3) 100%)',
      border: '1px solid rgba(139, 92, 246, 0.4)',
      borderRadius: '9999px',
      color: '#e9d5ff',
      fontSize: '0.9rem',
      fontWeight: '700',
    },
    emptyState: {
      minHeight: '35rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px dashed rgba(148, 163, 184, 0.25)',
      borderRadius: '1.5rem',
    },
    emptyIcon: {
      position: 'relative',
      marginBottom: '2rem',
    },
    emptyIconBg: {
      padding: '2rem',
      background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.25) 0%, rgba(236, 72, 153, 0.25) 100%)',
      border: '2px solid rgba(139, 92, 246, 0.4)',
      borderRadius: '9999px',
      boxShadow: '0 20px 60px rgba(139, 92, 246, 0.3)',
    },
    emptyTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#e2e8f0',
      marginBottom: '0.75rem',
    },
    emptyText: {
      color: '#64748b',
      textAlign: 'center',
      maxWidth: '22rem',
      fontSize: '1.05rem',
      lineHeight: '1.6',
    },
    imageGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '1.5rem',
    },
    imageCard: {
      position: 'relative',
      aspectRatio: '1',
      background: 'rgba(30, 41, 59, 0.6)',
      borderRadius: '1.25rem',
      overflow: 'hidden',
      border: '2px solid rgba(148, 163, 184, 0.15)',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      padding: '1.25rem',
    },
    imageOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.5) 50%, transparent 100%)',
      opacity: 0,
      transition: 'opacity 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    zoomIcon: {
      padding: '1rem',
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      borderRadius: '9999px',
      border: '2px solid rgba(255, 255, 255, 0.3)',
    },
    modal: {
      position: 'fixed',
      inset: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(0, 0, 0, 0.95)',
      backdropFilter: 'blur(20px)',
      padding: '1.5rem',
    },
    modalContent: {
      position: 'relative',
      width: '100%',
      maxWidth: '70rem',
      background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
      borderRadius: '2rem',
      overflow: 'hidden',
      border: '2px solid rgba(148, 163, 184, 0.3)',
      boxShadow: '0 30px 70px rgba(0, 0, 0, 0.6)',
    },
    closeButton: {
      position: 'absolute',
      top: '1.5rem',
      right: '1.5rem',
      zIndex: 10,
      padding: '0.75rem',
      background: 'rgba(0, 0, 0, 0.7)',
      border: 'none',
      borderRadius: '9999px',
      color: '#e2e8f0',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(148, 163, 184, 0.2)',
    },
    modalImage: {
      width: '100%',
      aspectRatio: '1',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem',
    },
    modalImg: {
      maxWidth: '100%',
      maxHeight: '70vh',
      objectFit: 'contain',
      filter: 'drop-shadow(0 30px 60px rgba(0, 0, 0, 0.6))',
    },
    modalFooter: {
      padding: '2.5rem',
      background: 'rgba(30, 41, 59, 0.9)',
      backdropFilter: 'blur(30px)',
      borderTop: '2px solid rgba(148, 163, 184, 0.2)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1.5rem',
    },
    modalTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: 'white',
      marginBottom: '0.5rem',
    },
    modalSubtitle: {
      fontSize: '1rem',
      color: '#94a3b8',
    },
    downloadButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '1rem 2rem',
      background: 'linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%)',
      border: 'none',
      borderRadius: '1rem',
      color: 'white',
      fontWeight: '700',
      fontSize: '1.05rem',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 15px 40px rgba(139, 92, 246, 0.4)',
    },
  };

  // Media query styles (applied via inline media queries)
  const desktopGrid = window.innerWidth >= 1024;

  return (
    <div style={styles.container}>
      {/* Animated background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />
      <div style={styles.orb3} />

      {/* Floating particles */}
      <div style={styles.particleContainer}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            <Particle
              delay={Math.random() * 5}
              duration={8 + Math.random() * 4}
              size={2 + Math.random() * 4}
            />
          </div>
        ))}
      </div>

      <div style={styles.content}>
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={styles.header}
        >
          <div style={styles.iconWrapper}>
            <motion.div 
              style={styles.iconBg}
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.06, 1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Wand2 size={56} color="white" strokeWidth={2.5} />
            </motion.div>
          </div>
          
          <motion.h1 
            style={styles.title}
            animate={{
              textShadow: [
                '0 0 80px rgba(139, 92, 246, 0.5)',
                '0 0 100px rgba(236, 72, 153, 0.6)',
                '0 0 80px rgba(139, 92, 246, 0.5)',
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            AI Logo Studio
          </motion.h1>
          <p style={styles.subtitle}>
            Create stunning, professional logos instantly with the power of artificial intelligence
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: desktopGrid ? '2fr 3fr' : '1fr',
          gap: '2rem',
        }}>
          {/* Control Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div style={styles.panelGlow}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Main Prompt */}
                <div>
                  <label style={styles.label}>
                    <Sparkles size={22} color="#c4b5fd" />
                    Describe Your Logo
                  </label>
                  <textarea
                    value={positivePrompt}
                    onChange={(e) => setPositivePrompt(e.target.value)}
                    placeholder="e.g., Modern minimalist tech startup logo with geometric shapes, vibrant gradient colors, sleek and professional..."
                    style={styles.textarea}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#8b5cf6';
                      e.target.style.boxShadow = '0 0 0 4px rgba(139, 92, 246, 0.2), 0 0 20px rgba(139, 92, 246, 0.3)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                      e.target.style.boxShadow = 'none';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  />
                </div>

                {/* Negative Prompt */}
                <div>
                  <label style={styles.label}>
                    <X size={20} color="#94a3b8" />
                    Avoid (Optional)
                  </label>
                  <input
                    type="text"
                    value={negativePrompt}
                    onChange={(e) => setNegativePrompt(e.target.value)}
                    placeholder="Elements to exclude..."
                    style={styles.input}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#8b5cf6';
                      e.target.style.boxShadow = '0 0 0 4px rgba(139, 92, 246, 0.2)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                      e.target.style.boxShadow = 'none';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  />
                </div>

                {/* Advanced Settings */}
                <div>
                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    style={styles.advancedButton}
                    onMouseEnter={(e) => e.target.style.color = '#c4b5fd'}
                    onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
                  >
                    <Settings size={22} />
                    <span>Advanced Settings</span>
                    <ChevronDown 
                      size={18} 
                      style={{ 
                        transform: showAdvanced ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease'
                      }} 
                    />
                  </button>
                  
                  <AnimatePresence>
                    {showAdvanced && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={styles.advancedGrid}>
                          <div>
                            <label style={{ ...styles.label, fontSize: '0.9rem', marginBottom: '0.625rem' }}>Steps</label>
                            <input
                              type="number"
                              value={steps}
                              min={4}
                              max={50}
                              onChange={(e) => setSteps(e.target.value)}
                              style={styles.smallInput}
                              onFocus={(e) => {
                                e.target.style.borderColor = '#8b5cf6';
                                e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.2)';
                              }}
                              onBlur={(e) => {
                                e.target.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                                e.target.style.boxShadow = 'none';
                              }}
                            />
                          </div>
                          <div>
                            <label style={{ ...styles.label, fontSize: '0.9rem', marginBottom: '0.625rem' }}>Width</label>
                            <input
                              type="number"
                              value={width}
                              min={512}
                              max={1536}
                              step={16}
                              onChange={(e) => setWidth(e.target.value)}
                              style={styles.smallInput}
                              onFocus={(e) => {
                                e.target.style.borderColor = '#8b5cf6';
                                e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.2)';
                              }}
                              onBlur={(e) => {
                                e.target.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                                e.target.style.boxShadow = 'none';
                              }}
                            />
                          </div>
                          <div>
                            <label style={{ ...styles.label, fontSize: '0.9rem', marginBottom: '0.625rem' }}>Height</label>
                            <input
                              type="number"
                              value={height}
                              min={512}
                              max={1536}
                              step={16}
                              onChange={(e) => setHeight(e.target.value)}
                              style={styles.smallInput}
                              onFocus={(e) => {
                                e.target.style.borderColor = '#8b5cf6';
                                e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.2)';
                              }}
                              onBlur={(e) => {
                                e.target.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                                e.target.style.boxShadow = 'none';
                              }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Error Message */}
                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      style={styles.errorBox}
                    >
                      <AlertCircle size={22} style={{ flexShrink: 0, marginTop: '0.125rem' }} />
                      <p style={{ margin: 0, fontWeight: '600' }}>{error}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Generate Button */}
                <motion.button
                  onClick={handleGenerate}
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  style={{
                    ...styles.button,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    animation: loading ? 'none' : 'button-pulse 3s ease-in-out infinite',
                  }}
                  onMouseEnter={(e) => !loading && (e.target.style.boxShadow = '0 20px 50px rgba(139, 92, 246, 0.6), 0 0 40px rgba(236, 72, 153, 0.4)')}
                  onMouseLeave={(e) => e.target.style.boxShadow = '0 10px 35px rgba(139, 92, 246, 0.4)'}
                >
                  {loading ? (
                    <>
                      <Loader2 size={24} style={{ animation: 'spin 1s linear infinite' }} />
                      <span>Generating Magic...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={24} />
                      <span>Generate Logo</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div style={{ ...styles.panel, minHeight: desktopGrid ? '45rem' : '35rem' }}>
              <div style={styles.galleryHeader}>
                <div style={styles.galleryTitle}>
                  <ImagePlus size={28} color="#c4b5fd" />
                  Your Creations
                </div>
                {generatedImages.length > 0 && (
                  <motion.span 
                    style={styles.badge}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    {generatedImages.length}
                  </motion.span>
                )}
              </div>
              
              {generatedImages.length === 0 ? (
                <div style={styles.emptyState}>
                  <motion.div
                    animate={{ 
                      y: [0, -12, 0],
                      rotate: [0, 6, -6, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    style={styles.emptyIcon}
                  >
                    <div style={styles.emptyIconBg}>
                      <Sparkles size={56} color="#c4b5fd" />
                    </div>
                  </motion.div>
                  <h3 style={styles.emptyTitle}>Ready to Create Magic?</h3>
                  <p style={styles.emptyText}>
                    Describe your vision above and watch AI bring it to life in seconds
                  </p>
                </div>
              ) : (
                <div style={styles.imageGrid}>
                  <AnimatePresence mode="popLayout">
                    {generatedImages.map((img, index) => (
                      <motion.div
                        key={img}
                        layout
                        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 400, 
                          damping: 25,
                          rotate: { duration: 0.3 }
                        }}
                        style={styles.imageCard}
                        onClick={() => setSelectedImage(img)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.6)';
                          e.currentTarget.style.transform = 'scale(1.05) translateY(-8px)';
                          e.currentTarget.style.boxShadow = '0 25px 50px rgba(139, 92, 246, 0.4), 0 0 40px rgba(236, 72, 153, 0.3)';
                          const overlay = e.currentTarget.querySelector('.overlay');
                          if (overlay) overlay.style.opacity = '1';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.15)';
                          e.currentTarget.style.transform = 'scale(1) translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                          const overlay = e.currentTarget.querySelector('.overlay');
                          if (overlay) overlay.style.opacity = '0';
                        }}
                      >
                        <img 
                          src={img} 
                          alt={`Logo ${index + 1}`} 
                          style={styles.image}
                        />
                        <div className="overlay" style={styles.imageOverlay}>
                          <div style={styles.zoomIcon}>
                            <ZoomIn size={28} color="white" />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.modal}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              style={styles.modalContent}
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                style={styles.closeButton}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(0, 0, 0, 0.9)';
                  e.target.style.transform = 'scale(1.15) rotate(90deg)';
                  e.target.style.borderColor = 'rgba(139, 92, 246, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(0, 0, 0, 0.7)';
                  e.target.style.transform = 'scale(1) rotate(0deg)';
                  e.target.style.borderColor = 'rgba(148, 163, 184, 0.2)';
                }}
              >
                <X size={24} />
              </button>
              
              <div style={styles.modalImage}>
                <motion.img 
                  src={selectedImage} 
                  alt="Full view" 
                  style={styles.modalImg}
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              </div>
              
              <div style={styles.modalFooter}>
                <div>
                  <h3 style={styles.modalTitle}>Your AI Logo</h3>
                  <p style={styles.modalSubtitle}>Ready to download and use anywhere</p>
                </div>
                <a
                  href={selectedImage}
                  download="ai-logo.png"
                  style={styles.downloadButton}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.08)';
                    e.target.style.boxShadow = '0 20px 50px rgba(139, 92, 246, 0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 15px 40px rgba(139, 92, 246, 0.4)';
                  }}
                >
                  <Download size={22} />
                  Download
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LogoGenerator;