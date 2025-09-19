import React, { useState, useEffect } from 'react';
import { ArrowDown, Play, Pause, RotateCcw } from 'lucide-react';

const MainContent = ({ setIntensity, activeEffect }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSection, setCurrentSection] = useState('home');

  // Scroll suave para seções
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setCurrentSection(sectionId);
    }
  };

  // Detectar seção atual baseada no scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
    setIntensity(isPlaying ? 0 : 50);
  };

  const resetAnimation = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-blue-900/20" />
          {/* Animated grid */}
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
              `,
              backgroundSize: '100px 100px',
              animation: 'gridFloat 20s linear infinite'
            }}
          />
        </div>

        <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
          <h1 
            className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
            style={{
              background: 'linear-gradient(45deg, #ff0040, #ff0080, #8000ff, #0080ff)',
              backgroundSize: '400% 400%',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              animation: 'gradientShift 4s ease-in-out infinite'
            }}
          >
            MUNDO DAS
            <br />
            ANIMAÇÕES
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Explore um universo de efeitos visuais interativos onde água, fogo, terra e energia 
            respondem ao movimento do seu cursor
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={toggleAnimation}
              className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-red-500/25"
              style={{
                boxShadow: '0 0 20px rgba(255, 0, 64, 0.3)'
              }}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              <span>{isPlaying ? 'Pausar' : 'Reproduzir'} Animações</span>
            </button>

            <button
              onClick={resetAnimation}
              className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2"
            >
              <RotateCcw size={20} />
              <span>Reiniciar</span>
            </button>
          </div>

          {/* Indicador de scroll */}
          <button
            onClick={() => scrollToSection('about')}
            className="animate-bounce text-gray-400 hover:text-white transition-colors duration-300"
          >
            <ArrowDown size={32} />
          </button>
        </div>

        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 relative">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span 
                className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
              >
                Sobre o Projeto
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Este projeto combina tecnologia web avançada com arte digital interativa. 
              Utilizando algoritmos de sistemas de partículas em tempo real, criamos 
              experiências visuais que reagem dinamicamente aos movimentos do usuário.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" />
                <span>Sistemas de partículas em tempo real</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full shadow-lg shadow-green-500/50" />
                <span>Interação baseada em movimento do mouse</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-lg shadow-yellow-500/50" />
                <span>Múltiplos efeitos visuais temáticos</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full shadow-lg shadow-red-500/50" />
                <span>Renderização otimizada com Canvas API</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800">
              <h3 className="text-2xl font-semibold mb-4 text-center">Efeito Atual</h3>
              <div className="text-center">
                <div 
                  className="inline-block px-6 py-3 rounded-full text-lg font-medium"
                  style={{
                    background: `linear-gradient(45deg, ${getEffectColor(activeEffect)}, ${getEffectColor(activeEffect)}80)`,
                    boxShadow: `0 0 20px ${getEffectColor(activeEffect)}40`
                  }}
                >
                  {getEffectName(activeEffect)}
                </div>
                <p className="text-gray-400 mt-4">
                  Mova o mouse para ver a magia acontecer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="min-h-screen py-20 relative">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              Galeria de Efeitos
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {getEffectsList().map((effect, index) => (
              <div 
                key={effect.id}
                className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-2xl border border-gray-800 hover:border-gray-600 transition-all duration-300 transform hover:scale-105"
                style={{
                  boxShadow: `0 4px 20px ${effect.color}20`
                }}
              >
                <div 
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(45deg, ${effect.color}, ${effect.color}80)`,
                    boxShadow: `0 0 20px ${effect.color}40`
                  }}
                >
                  <effect.icon size={24} color="white" />
                </div>
                <h3 className="text-xl font-semibold text-center mb-3">{effect.name}</h3>
                <p className="text-gray-400 text-center text-sm leading-relaxed">
                  {effect.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-red-400 to-orange-600 bg-clip-text text-transparent">
              Entre em Contato
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Interessado em criar animações personalizadas ou tem ideias para novos efeitos? 
            Vamos conversar!
          </p>

          <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 max-w-md mx-auto">
            <div className="space-y-4">
              <div className="text-left">
                <label className="block text-sm font-medium text-gray-300 mb-2">Nome</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              <div className="text-left">
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>
              <div className="text-left">
                <label className="block text-sm font-medium text-gray-300 mb-2">Mensagem</label>
                <textarea 
                  rows="4" 
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500 transition-colors resize-none"
                  placeholder="Sua mensagem..."
                />
              </div>
              <button className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-red-500/25">
                Enviar Mensagem
              </button>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes gridFloat {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 100px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(90deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
          75% { transform: translateY(-15px) rotate(270deg); }
        }
      `}</style>
    </div>
  );
};

// Funções auxiliares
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

const getEffectName = (effect) => {
  const names = {
    water: 'Água',
    smoke: 'Fumaça',
    fire: 'Fogo',
    earth: 'Terra',
    dust: 'Pó',
    lightning: 'Raios',
    neon: 'Neon'
  };
  return names[effect] || 'Água';
};

const getEffectsList = () => {
  const { Droplets, Wind, Zap, Mountain, Sparkles } = require('lucide-react');
  
  return [
    { 
      id: 'water', 
      name: 'Água', 
      icon: Droplets, 
      color: '#0099ff',
      description: 'Gotas fluidas que caem suavemente seguindo a gravidade'
    },
    { 
      id: 'smoke', 
      name: 'Fumaça', 
      icon: Wind, 
      color: '#666666',
      description: 'Partículas etéreas que flutuam e se dispersam no ar'
    },
    { 
      id: 'fire', 
      name: 'Fogo', 
      icon: Zap, 
      color: '#ff3300',
      description: 'Chamas dançantes que sobem rapidamente em movimento caótico'
    },
    { 
      id: 'earth', 
      name: 'Terra', 
      icon: Mountain, 
      color: '#8B4513',
      description: 'Partículas sólidas que seguem movimentos terrestres naturais'
    },
    { 
      id: 'dust', 
      name: 'Pó', 
      icon: Sparkles, 
      color: '#D2B48C',
      description: 'Finas partículas que dançam suspensas no ar'
    },
    { 
      id: 'lightning', 
      name: 'Raios', 
      icon: Zap, 
      color: '#ffff00',
      description: 'Energia elétrica que percorre caminhos erráticos e brilhantes'
    }
  ];
};

export default MainContent;