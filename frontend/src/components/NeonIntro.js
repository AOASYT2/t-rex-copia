import React, { useState, useEffect } from 'react';

const NeonIntro = ({ onComplete }) => {
  const [stage, setStage] = useState(0);
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  const messages = [
    "INICIANDO SISTEMA",
    "CARREGANDO ELEMENTOS",
    "ATIVANDO ANIMAÇÕES",
    "BEM-VINDO"
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (stage < messages.length) {
        // Efeito de digitação
        const currentMessage = messages[stage];
        let currentIndex = 0;
        
        const typeWriter = setInterval(() => {
          if (currentIndex <= currentMessage.length) {
            setText(currentMessage.slice(0, currentIndex));
            currentIndex++;
          } else {
            clearInterval(typeWriter);
            // Aguardar antes de ir para próxima mensagem
            setTimeout(() => {
              if (stage === messages.length - 1) {
                // Última mensagem - completar intro
                setTimeout(() => {
                  onComplete();
                }, 2000);
              } else {
                setStage(stage + 1);
                setText('');
              }
            }, 1000);
          }
        }, 80);

        return () => clearInterval(typeWriter);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [stage, onComplete]);

  // Cursor piscando
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center overflow-hidden">
      {/* Efeitos de fundo */}
      <div className="absolute inset-0">
        {/* Grid neon */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 0, 64, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 0, 64, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'gridMove 10s linear infinite'
          }}
        />
        
        {/* Partículas de fundo */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-red-500 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                boxShadow: '0 0 10px #ff0040'
              }}
            />
          ))}
        </div>

        {/* Círculos concêntricos */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full border border-red-500"
                style={{
                  width: `${200 + i * 100}px`,
                  height: `${200 + i * 100}px`,
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  borderColor: '#ff0040',
                  boxShadow: `0 0 20px #ff0040`,
                  animation: `neonPulse ${3 + i}s ease-in-out infinite`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 text-center">
        {/* Logo/Nome */}
        <div className="mb-8">
          <h1 
            className="text-6xl font-bold mb-4"
            style={{
              color: '#ff0040',
              textShadow: `
                0 0 5px #ff0040,
                0 0 10px #ff0040,
                0 0 15px #ff0040,
                0 0 20px #ff0040
              `,
              fontFamily: 'monospace',
              animation: 'neonGlow 2s ease-in-out infinite alternate'
            }}
          >
            ANIMATION STUDIO
          </h1>
        </div>

        {/* Barra de progresso */}
        <div className="w-96 h-1 bg-gray-800 rounded-full mb-8 mx-auto overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-red-500 to-pink-500 rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${((stage + 1) / messages.length) * 100}%`,
              boxShadow: '0 0 10px #ff0040'
            }}
          />
        </div>

        {/* Texto animado */}
        <div className="h-16 flex items-center justify-center">
          <p 
            className="text-2xl font-mono"
            style={{
              color: '#ff0040',
              textShadow: '0 0 10px #ff0040',
              minHeight: '2rem'
            }}
          >
            {text}
            <span 
              className={`ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}
              style={{ color: '#ff0040' }}
            >
              |
            </span>
          </p>
        </div>

        {/* Indicador de loading */}
        <div className="mt-12 flex justify-center space-x-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-red-500 rounded-full animate-bounce"
              style={{
                animationDelay: `${i * 0.2}s`,
                boxShadow: '0 0 10px #ff0040'
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes neonPulse {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.05); }
        }
        
        @keyframes neonGlow {
          0% { 
            text-shadow: 
              0 0 5px #ff0040,
              0 0 10px #ff0040,
              0 0 15px #ff0040,
              0 0 20px #ff0040;
          }
          100% { 
            text-shadow: 
              0 0 10px #ff0040,
              0 0 20px #ff0040,
              0 0 30px #ff0040,
              0 0 40px #ff0040;
          }
        }
      `}</style>
    </div>
  );
};

export default NeonIntro;