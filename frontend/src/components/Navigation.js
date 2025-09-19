import React, { useState } from 'react';
import { Zap, Droplets, Wind, Mountain, Sparkles, Home, User, Mail } from 'lucide-react';

const Navigation = ({ activeEffect, setActiveEffect, setIntensity }) => {
  const [isOpen, setIsOpen] = useState(false);

  const effects = [
    { id: 'water', name: 'Água', icon: Droplets, color: '#0099ff' },
    { id: 'smoke', name: 'Fumaça', icon: Wind, color: '#666666' },
    { id: 'fire', name: 'Fogo', icon: Zap, color: '#ff3300' },
    { id: 'earth', name: 'Terra', icon: Mountain, color: '#8B4513' },
    { id: 'dust', name: 'Pó', icon: Sparkles, color: '#D2B48C' },
    { id: 'lightning', name: 'Raios', icon: Zap, color: '#ffff00' },
    { id: 'neon', name: 'Neon', icon: Sparkles, color: '#ff0040' }
  ];

  const menuItems = [
    { id: 'home', name: 'Início', icon: Home },
    { id: 'about', name: 'Sobre', icon: User },
    { id: 'contact', name: 'Contato', icon: Mail }
  ];

  return (
    <>
      {/* Menu principal */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <span 
                className="text-2xl font-bold"
                style={{
                  color: '#ff0040',
                  textShadow: '0 0 10px #ff0040'
                }}
              >
                ANIMATION
              </span>
            </div>

            {/* Menu items - Desktop */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {menuItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.id}
                      className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 flex items-center space-x-2 group"
                      style={{
                        ':hover': {
                          textShadow: '0 0 5px #ff0040'
                        }
                      }}
                    >
                      <IconComponent size={16} className="group-hover:text-red-400 transition-colors" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Menu mobile toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-400 hover:text-white focus:outline-none"
              >
                <div className="w-6 h-6 relative">
                  <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isOpen ? 'rotate-45 top-3' : 'top-1'}`} />
                  <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out top-3 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
                  <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isOpen ? '-rotate-45 top-3' : 'top-5'}`} />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Menu mobile */}
        {isOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left flex items-center space-x-2"
                  >
                    <IconComponent size={16} />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Painel de controle de efeitos */}
      <div className="fixed right-4 top-20 z-40 bg-black/80 backdrop-blur-md rounded-lg border border-gray-800 p-4 max-w-xs">
        <h3 className="text-white text-lg font-semibold mb-4 text-center">
          Efeitos de Animação
        </h3>
        
        {/* Grid de efeitos */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {effects.map((effect) => {
            const IconComponent = effect.icon;
            return (
              <button
                key={effect.id}
                onClick={() => setActiveEffect(effect.id)}
                className={`p-3 rounded-lg border transition-all duration-300 flex flex-col items-center space-y-1 ${
                  activeEffect === effect.id
                    ? 'border-red-500 bg-red-500/20'
                    : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                }`}
                style={{
                  boxShadow: activeEffect === effect.id ? `0 0 15px ${effect.color}40` : 'none'
                }}
              >
                <IconComponent 
                  size={20} 
                  style={{ 
                    color: activeEffect === effect.id ? effect.color : '#9ca3af' 
                  }} 
                />
                <span 
                  className="text-xs"
                  style={{ 
                    color: activeEffect === effect.id ? effect.color : '#9ca3af' 
                  }}
                >
                  {effect.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Controle de intensidade */}
        <div className="mb-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Intensidade
          </label>
          <input
            type="range"
            min="10"
            max="100"
            defaultValue="50"
            onChange={(e) => setIntensity(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #ff0040 0%, #ff0040 50%, #374151 50%, #374151 100%)`
            }}
          />
        </div>

        {/* Indicações */}
        <div className="text-xs text-gray-400 text-center">
          Mova o mouse para criar animações
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #ff0040;
          cursor: pointer;
          box-shadow: 0 0 10px #ff0040;
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #ff0040;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px #ff0040;
        }
      `}</style>
    </>
  );
};

export default Navigation;