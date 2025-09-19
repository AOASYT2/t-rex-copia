import React, { useState, useEffect } from "react";
import "./App.css";
import ParticleSystem from "./components/ParticleSystem";
import NeonIntro from "./components/NeonIntro";
import Navigation from "./components/Navigation";
import MainContent from "./components/MainContent";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeEffect, setActiveEffect] = useState('water');
  const [intensity, setIntensity] = useState(50);

  // Rastrear posição do mouse
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Efeitos especiais no scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const rate = scrolled * -0.5;
      
      // Parallax effect nos elementos de fundo
      const background = document.querySelector('.parallax-bg');
      if (background) {
        background.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Efeitos de clique
  const handleClick = (e) => {
    // Criar explosão de partículas no clique
    const burst = Array.from({ length: 20 }, (_, i) => ({
      x: e.clientX + (Math.random() - 0.5) * 100,
      y: e.clientY + (Math.random() - 0.5) * 100,
      effect: activeEffect
    }));
    
    // Aqui você pode implementar lógica adicional para explosões
    console.log('Burst effect at:', e.clientX, e.clientY);
  };

  const completeIntro = () => {
    setShowIntro(false);
  };

  if (showIntro) {
    return <NeonIntro onComplete={completeIntro} />;
  }

  return (
    <div className="App relative min-h-screen bg-black overflow-x-hidden" onClick={handleClick}>
      {/* Background parallax */}
      <div className="parallax-bg fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 opacity-50" />
      
      {/* Sistema de partículas */}
      <ParticleSystem 
        mousePosition={mousePosition}
        activeEffect={activeEffect}
        intensity={intensity}
      />
      
      {/* Navegação */}
      <Navigation 
        activeEffect={activeEffect}
        setActiveEffect={setActiveEffect}
        setIntensity={setIntensity}
      />
      
      {/* Conteúdo principal */}
      <MainContent 
        setIntensity={setIntensity}
        activeEffect={activeEffect}
      />

      {/* Toast notifications */}
      <Toaster />

      {/* Cursor personalizado */}
      <div 
        className="fixed pointer-events-none z-50 w-6 h-6 rounded-full border-2 transition-all duration-100 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          borderColor: getEffectColor(activeEffect),
          boxShadow: `0 0 20px ${getEffectColor(activeEffect)}80`,
          transform: `scale(${intensity / 50})`
        }}
      />

      {/* Efeitos globais de CSS */}
      <style jsx global>{`
        * {
          cursor: none;
        }
        
        body {
          background: #000;
          overflow-x: hidden;
        }
        
        ::selection {
          background: rgba(255, 0, 64, 0.3);
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #1a1a1a;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #ff0040, #8000ff);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #ff0060, #9000ff);
        }
      `}</style>
    </div>
  );
}

// Função auxiliar para cores dos efeitos
const getEffectColor = (effect) => {
  const colors = {
    water: '#0099ff',
    smoke: '#666666',
    fire: '#ff3300',
    earth: '#8B4513',
    dust: '#D2B48C',
    lightning: '#ffff00',
    neon: '#ff0040'
  };
  return colors[effect] || '#0099ff';
};

export default App;