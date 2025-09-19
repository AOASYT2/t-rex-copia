import React, { useEffect, useRef, useState } from 'react';

const ParticleSystem = ({ mousePosition, activeEffect, intensity = 50 }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);
  
  // Diferentes tipos de partículas
  const particleTypes = {
    water: { color: ['#0099ff', '#00ccff', '#66ddff'], size: [2, 6], speed: [1, 3], life: 120 },
    smoke: { color: ['#666666', '#999999', '#cccccc'], size: [8, 20], speed: [0.5, 2], life: 200 },
    fire: { color: ['#ff3300', '#ff6600', '#ffcc00'], size: [3, 8], speed: [2, 5], life: 80 },
    earth: { color: ['#8B4513', '#A0522D', '#D2691E'], size: [1, 4], speed: [0.3, 1.5], life: 150 },
    dust: { color: ['#D2B48C', '#F4A460', '#DEB887'], size: [1, 3], speed: [0.8, 2.5], life: 100 },
    lightning: { color: ['#ffffff', '#ffff00', '#00ffff'], size: [1, 2], speed: [5, 15], life: 20 },
    neon: { color: ['#ff0040', '#ff0080', '#ff00ff'], size: [2, 5], speed: [1, 4], life: 90 }
  };

  class Particle {
    constructor(x, y, type) {
      const config = particleTypes[type] || particleTypes.water;
      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * (config.speed[1] - config.speed[0]) + config.speed[0];
      this.vy = (Math.random() - 0.5) * (config.speed[1] - config.speed[0]) + config.speed[0];
      this.size = Math.random() * (config.size[1] - config.size[0]) + config.size[0];
      this.life = config.life;
      this.maxLife = config.life;
      this.color = config.color[Math.floor(Math.random() * config.color.length)];
      this.type = type;
      this.angle = Math.random() * Math.PI * 2;
      this.spin = (Math.random() - 0.5) * 0.2;
    }

    update(mouseX, mouseY) {
      // Movimento baseado no tipo
      if (this.type === 'water') {
        this.vy += 0.05; // Gravidade
        this.vx *= 0.98; // Resistência
      } else if (this.type === 'smoke') {
        this.vy -= 0.02; // Flutuação
        this.vx += (Math.random() - 0.5) * 0.1; // Movimento aleatório
      } else if (this.type === 'fire') {
        this.vy -= 0.1; // Sobe rapidamente
        this.vx += (Math.random() - 0.5) * 0.3;
      } else if (this.type === 'lightning') {
        // Movimento errático para raios
        this.vx += (Math.random() - 0.5) * 2;
        this.vy += (Math.random() - 0.5) * 2;
      }

      // Atração ao mouse
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 150) {
        const force = (150 - distance) / 150;
        this.vx += (dx / distance) * force * 0.1;
        this.vy += (dy / distance) * force * 0.1;
      }

      this.x += this.vx;
      this.y += this.vy;
      this.angle += this.spin;
      this.life--;
    }

    draw(ctx) {
      const alpha = this.life / this.maxLife;
      ctx.save();
      
      if (this.type === 'lightning') {
        // Efeito especial para raios
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;
        ctx.strokeStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = this.size;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.vx * 3, this.y + this.vy * 3);
        ctx.stroke();
      } else if (this.type === 'neon') {
        // Efeito neon
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Partículas normais
        ctx.globalAlpha = alpha * 0.8;
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.beginPath();
        
        if (this.type === 'smoke') {
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        } else {
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      
      ctx.restore();
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Adicionar novas partículas perto do mouse
      if (mousePosition.x > 0 && mousePosition.y > 0) {
        for (let i = 0; i < Math.min(intensity / 10, 5); i++) {
          const offsetX = (Math.random() - 0.5) * 40;
          const offsetY = (Math.random() - 0.5) * 40;
          particlesRef.current.push(
            new Particle(
              mousePosition.x + offsetX,
              mousePosition.y + offsetY,
              activeEffect
            )
          );
        }
      }

      // Atualizar e desenhar partículas
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.update(mousePosition.x, mousePosition.y);
        particle.draw(ctx);
        return particle.life > 0;
      });

      // Limitar número de partículas
      if (particlesRef.current.length > 500) {
        particlesRef.current = particlesRef.current.slice(-300);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mousePosition, activeEffect, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-10"
      style={{ background: 'transparent' }}
    />
  );
};

export default ParticleSystem;