import React, { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    // Track mouse with smooth interpolation (lerp)
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const targetMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    
    // Ambient shimmer pulsing
    let ambientPulse = 0;

    const handleMouseMove = (e) => {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle with depth and parallax behavior
    class GoldDustParticle {
      constructor(isDust = false) {
        this.isDust = isDust;
        this.reset(true);
      }

      reset(initY = false) {
        this.x = Math.random() * canvas.width;
        this.y = initY ? Math.random() * canvas.height : canvas.height + 20;
        
        // Depth-based settings: 0 (background, small/slow) to 1 (foreground, large/fast)
        this.depth = Math.random();
        
        if (this.isDust) {
          // Tiny background gold dust
          this.size = Math.random() * 0.8 + 0.2;
          this.speedY = (Math.random() * 0.15 + 0.05) * (0.5 + this.depth * 0.5);
          this.speedX = (Math.random() - 0.5) * 0.05;
          this.baseOpacity = Math.random() * 0.15 + 0.05;
        } else {
          // Larger foreground floating sparkles
          this.size = Math.random() * 1.5 + 0.8;
          this.speedY = (Math.random() * 0.35 + 0.15) * (0.4 + this.depth * 0.6);
          this.speedX = (Math.random() - 0.5) * 0.12;
          this.baseOpacity = Math.random() * 0.35 + 0.15;
        }
        
        this.opacity = this.baseOpacity;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = Math.random() * 0.015 + 0.005;
        
        // Interaction spring vectors
        this.vx = 0;
        this.vy = 0;
      }

      update() {
        this.phase += this.phaseSpeed;
        
        // Parallax offset based on eased mouse position
        const halfWidth = canvas.width / 2;
        const halfHeight = canvas.height / 2;
        const parallaxX = ((mouse.x - halfWidth) / halfWidth) * 15 * (this.depth - 0.5);
        const parallaxY = ((mouse.y - halfHeight) / halfHeight) * 15 * (this.depth - 0.5);

        // Slow upwards movement + sine wave sway
        this.y -= this.speedY + this.vy;
        this.x += this.speedX + Math.sin(this.phase) * 0.12 + this.vx;

        // Interaction with mouse: fluid swirl / repel
        const dx = (this.x + parallaxX) - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Return behavior (damping force)
        this.vx *= 0.95;
        this.vy *= 0.95;

        const maxInfluence = 180;
        if (dist < maxInfluence) {
          const force = (maxInfluence - dist) / maxInfluence;
          // Swirl effect around cursor
          const angle = Math.atan2(dy, dx);
          const swirlAngle = angle + Math.PI / 2;
          
          // Apply swirl force
          this.vx += Math.cos(swirlAngle) * force * 0.4 * (0.3 + this.depth * 0.7);
          this.vy += Math.sin(swirlAngle) * force * 0.4 * (0.3 + this.depth * 0.7);
          
          // Gentle push away
          this.vx += Math.cos(angle) * force * 0.2;
          this.vy += Math.sin(angle) * force * 0.2;
          
          // Boost opacity near cursor to simulate sparkling reaction
          this.opacity = Math.min(0.85, this.baseOpacity + force * 0.45);
        } else {
          // Standard twinkling opacity pulse
          this.opacity = this.baseOpacity * (0.6 + 0.4 * Math.sin(this.phase * 2));
        }

        // Reset when moving offscreen
        const finalX = this.x + parallaxX;
        if (this.y < -20 || finalX < -20 || finalX > canvas.width + 20) {
          this.reset(false);
        }
      }

      draw() {
        const halfWidth = canvas.width / 2;
        const halfHeight = canvas.height / 2;
        const parallaxX = ((mouse.x - halfWidth) / halfWidth) * 15 * (this.depth - 0.5);

        const renderX = this.x + parallaxX;
        const renderY = this.y;

        ctx.beginPath();
        const glowRad = this.isDust ? this.size * 1.5 : this.size * 2.8;
        const gradient = ctx.createRadialGradient(
          renderX, renderY, 0,
          renderX, renderY, glowRad
        );
        
        // Premium metallic golden gradient stops
        gradient.addColorStop(0, `rgba(255, 244, 214, ${this.opacity})`);
        gradient.addColorStop(0.3, `rgba(212, 175, 55, ${this.opacity * 0.75})`);
        gradient.addColorStop(0.7, `rgba(140, 106, 47, ${this.opacity * 0.2})`);
        gradient.addColorStop(1, 'rgba(5, 5, 5, 0)');
        
        ctx.fillStyle = gradient;
        ctx.arc(renderX, renderY, glowRad * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Dynamic wave paths rendering (cinematic liquid gold current)
    const drawLiquidWave = (offsetY, amplitude, frequency, speed, opacity, colorHex, timeVal) => {
      ctx.beginPath();
      
      // Calculate current wave points
      for (let x = 0; x <= canvas.width; x += 15) {
        // Distance and influence of mouse to create local wave compression/reaction
        const dx = x - mouse.x;
        const mouseDist = Math.abs(dx);
        const influence = Math.max(0, 1 - mouseDist / 400); // 400px radius
        
        // Eased wave displacement from mouse
        const mouseDisplacement = (mouse.y - canvas.height / 2) * 0.08 * influence;

        const y = offsetY + 
                  Math.sin(x * frequency + timeVal * speed) * amplitude + 
                  Math.cos(x * frequency * 0.45 - timeVal * speed * 0.8) * (amplitude * 0.4) +
                  mouseDisplacement;
                  
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();

      // Create rich vertical fading gradient
      const gradient = ctx.createLinearGradient(0, offsetY - amplitude * 1.5, 0, canvas.height);
      gradient.addColorStop(0, `rgba(${colorHex}, ${opacity})`);
      gradient.addColorStop(0.3, `rgba(${colorHex}, ${opacity * 0.4})`);
      gradient.addColorStop(0.7, `rgba(${colorHex}, ${opacity * 0.1})`);
      gradient.addColorStop(1, 'rgba(5, 5, 5, 0)');

      ctx.fillStyle = gradient;
      ctx.fill();
    };

    // Initialize multi-layer particle system
    const dustCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 25000));
    const sparkleCount = Math.min(40, Math.floor((canvas.width * canvas.height) / 50000));
    
    const particles = [
      ...Array.from({ length: dustCount }, () => new GoldDustParticle(true)),
      ...Array.from({ length: sparkleCount }, () => new GoldDustParticle(false))
    ];

    // Main 60 FPS Render Cycle
    const render = () => {
      time += 0.008;
      ambientPulse = Math.sin(time * 0.5) * 0.5 + 0.5; // 0 to 1 pulse

      // Smooth lerp easing for mouse target coordinates
      mouse.x += (targetMouse.x - mouse.x) * 0.075;
      mouse.y += (targetMouse.y - mouse.y) * 0.075;

      // Base solid backdrop clear
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // --- LAYER 1: Deep Volumetric Mesh Gradients (Static Ambient) ---
      const meshGradient1 = ctx.createRadialGradient(
        canvas.width * 0.25 + Math.sin(time * 0.2) * 50, 
        canvas.height * 0.3 + Math.cos(time * 0.15) * 50, 
        0,
        canvas.width * 0.25, 
        canvas.height * 0.3, 
        canvas.width * 0.5
      );
      meshGradient1.addColorStop(0, 'rgba(140, 106, 47, 0.13)');
      meshGradient1.addColorStop(0.5, 'rgba(212, 175, 55, 0.03)');
      meshGradient1.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = meshGradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const meshGradient2 = ctx.createRadialGradient(
        canvas.width * 0.8 - Math.cos(time * 0.1) * 60, 
        canvas.height * 0.7 + Math.sin(time * 0.25) * 60, 
        0,
        canvas.width * 0.8, 
        canvas.height * 0.7, 
        canvas.width * 0.6
      );
      meshGradient2.addColorStop(0, 'rgba(212, 175, 55, 0.11)');
      meshGradient2.addColorStop(0.6, 'rgba(140, 106, 47, 0.025)');
      meshGradient2.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = meshGradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Layer 1b: Slow moving sweep light (Ambient Golden Illumination)
      const sweepGradient = ctx.createRadialGradient(
        canvas.width * 0.5 + Math.sin(time * 0.07) * (canvas.width * 0.35),
        canvas.height * 0.5 + Math.cos(time * 0.09) * (canvas.height * 0.35),
        0,
        canvas.width * 0.5,
        canvas.height * 0.5,
        canvas.width * 0.75
      );
      sweepGradient.addColorStop(0, 'rgba(247, 231, 182, 0.05)');
      sweepGradient.addColorStop(0.4, 'rgba(212, 175, 55, 0.015)');
      sweepGradient.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = sweepGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // --- LAYER 2: Cinematic Gold Light Waves ---
      // Wave 1: Slow Deep Bronze Wave
      drawLiquidWave(
        canvas.height * 0.75, 
        45, 
        0.0012, 
        1.2, 
        0.035 + ambientPulse * 0.005, 
        '140, 106, 47', 
        time
      );

      // Wave 2: Middle Fluid Gold Wave (out of phase)
      drawLiquidWave(
        canvas.height * 0.82, 
        30, 
        0.0022, 
        1.8, 
        0.045, 
        '212, 175, 55', 
        time + 100
      );

      // Wave 3: Foreground Shimmering Champagne Wave
      drawLiquidWave(
        canvas.height * 0.87, 
        20, 
        0.0035, 
        2.5, 
        0.025 - ambientPulse * 0.005, 
        '247, 231, 182', 
        time + 200
      );

      // --- LAYER 3: Particles & Gold Dust ---
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // --- LAYER 4: High-Intensity Dynamic Gold Aura (Mouse Bloom) ---
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      
      ctx.beginPath();
      // Multi-layer gradient centered on eased cursor coordinates
      const cursorGlow = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, 450
      );
      
      // Core liquid light bloom
      cursorGlow.addColorStop(0, 'rgba(255, 244, 214, 0.16)');
      cursorGlow.addColorStop(0.12, 'rgba(212, 175, 55, 0.11)');
      cursorGlow.addColorStop(0.35, 'rgba(140, 106, 47, 0.045)');
      cursorGlow.addColorStop(0.65, 'rgba(140, 106, 47, 0.015)');
      cursorGlow.addColorStop(1, 'rgba(5, 5, 5, 0)');
      
      ctx.fillStyle = cursorGlow;
      ctx.arc(mouse.x, mouse.y, 450, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();

      // --- LAYER 5: Volumetric Vignette Lighting ---
      const vignette = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, canvas.width * 0.35,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.8
      );
      vignette.addColorStop(0, 'rgba(5, 5, 5, 0)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationFrameId = requestAnimationFrame(render);
    };
    
    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#050505] pointer-events-none select-none">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full block"
      />
    </div>
  );
};

export default AnimatedBackground;
