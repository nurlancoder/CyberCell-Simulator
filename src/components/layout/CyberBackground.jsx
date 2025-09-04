import { useEffect, useState } from 'react'

const CyberBackground = () => {
  const [particles, setParticles] = useState([])
  const [matrixLines, setMatrixLines] = useState([])

  useEffect(() => {
    const createParticles = () => {
      const newParticles = []
      for (let i = 0; i < 30; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 8,
          duration: 4 + Math.random() * 6,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.6 + 0.2
        })
      }
      setParticles(newParticles)
    }

    const createMatrixLines = () => {
      const newLines = []
      for (let i = 0; i < 15; i++) {
        newLines.push({
          id: i,
          x: Math.random() * 100,
          delay: Math.random() * 10,
          duration: 8 + Math.random() * 12,
          chars: generateRandomCode()
        })
      }
      setMatrixLines(newLines)
    }

    const generateRandomCode = () => {
      const codeChars = '01ABCDEFabcdef<>{}[]();'
      let result = ''
      for (let i = 0; i < 8 + Math.random() * 12; i++) {
        result += codeChars[Math.floor(Math.random() * codeChars.length)]
      }
      return result
    }

    createParticles()
    createMatrixLines()

    const interval = setInterval(() => {
      createParticles()
      createMatrixLines()
    }, 15000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="cyber-bg fixed top-0 left-0 w-full h-full z-[-1] overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950/50 to-slate-950">
      <div className="cyber-grid absolute top-0 left-0 w-full h-full">
        <div className="grid-overlay absolute inset-0 opacity-10">
          {Array.from({ length: 40 }).map((_, i) => (
            <div 
              key={`v-${i}`}
              className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent"
              style={{ left: `${(i * 2.5)}%` }}
            />
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <div 
              key={`h-${i}`}
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
              style={{ top: `${(i * 3.33)}%` }}
            />
          ))}
        </div>
      </div>

      <div className="particles-container absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle absolute w-1 h-1 bg-cyan-400/60 rounded-full shadow-lg shadow-cyan-400/50"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              animation: `particleFloat ${particle.duration}s linear ${particle.delay}s infinite, particleGlow 2s ease-in-out infinite alternate`
            }}
          />
        ))}
      </div>

      <div className="matrix-container absolute inset-0">
        {matrixLines.map((line) => (
          <div
            key={line.id}
            className="matrix-line absolute text-emerald-400/40 font-mono text-xs whitespace-nowrap select-none"
            style={{
              left: `${line.x}%`,
              animation: `matrixFall ${line.duration}s linear ${line.delay}s infinite`
            }}
          >
            {line.chars}
          </div>
        ))}
      </div>

      <div className="scan-lines absolute inset-0">
        <div className="scan-line-1 absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent animate-pulse"></div>
        <div className="scan-line-2 absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent"></div>
      </div>

      <div className="orbs-container absolute inset-0">
        <div className="orb-1 absolute w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="orb-2 absolute w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl top-1/3 -right-40"></div>
        <div className="orb-3 absolute w-64 h-64 bg-blue-500/5 rounded-full blur-3xl bottom-0 left-1/4"></div>
        <div className="orb-4 absolute w-72 h-72 bg-purple-500/5 rounded-full blur-3xl -bottom-36 -right-36"></div>
      </div>

      <div className="network-lines absolute inset-0">
        <svg className="w-full h-full opacity-10">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          <line x1="10%" y1="20%" x2="60%" y2="30%" stroke="url(#lineGrad)" strokeWidth="1">
            <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="70%" y1="15%" x2="90%" y2="80%" stroke="url(#lineGrad)" strokeWidth="1">
            <animate attributeName="opacity" values="0;1;0" dur="6s" repeatCount="indefinite" begin="1s" />
          </line>
          <line x1="20%" y1="70%" x2="80%" y2="40%" stroke="url(#lineGrad)" strokeWidth="1">
            <animate attributeName="opacity" values="0;1;0" dur="5s" repeatCount="indefinite" begin="2s" />
          </line>
          <line x1="5%" y1="90%" x2="40%" y2="10%" stroke="url(#lineGrad)" strokeWidth="1">
            <animate attributeName="opacity" values="0;1;0" dur="7s" repeatCount="indefinite" begin="3s" />
          </line>
        </svg>
      </div>

      <div className="hexagon-pattern absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-16 h-16 border border-cyan-400 transform rotate-12 hexagon"></div>
        <div className="absolute top-32 right-20 w-12 h-12 border border-emerald-400 transform -rotate-45 hexagon"></div>
        <div className="absolute bottom-20 left-1/3 w-20 h-20 border border-blue-400 transform rotate-30 hexagon"></div>
        <div className="absolute bottom-40 right-1/4 w-14 h-14 border border-purple-400 transform -rotate-60 hexagon"></div>
      </div>

      <style jsx>{`
        @keyframes particleFloat {
          0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) translateX(50px);
            opacity: 0;
          }
        }

        @keyframes particleGlow {
          0% {
            box-shadow: 0 0 5px rgba(6, 182, 212, 0.5);
          }
          100% {
            box-shadow: 0 0 20px rgba(6, 182, 212, 0.8), 0 0 30px rgba(6, 182, 212, 0.3);
          }
        }

        @keyframes matrixFall {
          0% {
            transform: translateY(-100px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }

        .scan-line-1 {
          top: 20%;
          animation: scanMove 8s ease-in-out infinite;
        }

        .scan-line-2 {
          top: 70%;
          animation: scanMove 12s ease-in-out infinite reverse;
        }

        @keyframes scanMove {
          0%, 100% {
            top: 0%;
            opacity: 0;
          }
          50% {
            top: 100%;
            opacity: 1;
          }
        }

        .hexagon {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          animation: hexRotate 20s linear infinite;
        }

        @keyframes hexRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .orb-1 {
          animation: orbFloat1 15s ease-in-out infinite;
        }

        .orb-2 {
          animation: orbFloat2 20s ease-in-out infinite;
        }

        .orb-3 {
          animation: orbFloat3 18s ease-in-out infinite;
        }

        .orb-4 {
          animation: orbFloat4 22s ease-in-out infinite;
        }

        @keyframes orbFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(50px, -30px) scale(1.1); }
          50% { transform: translate(-30px, 50px) scale(0.9); }
          75% { transform: translate(30px, 30px) scale(1.05); }
        }

        @keyframes orbFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 60px) scale(1.15); }
          66% { transform: translate(60px, -40px) scale(0.85); }
        }

        @keyframes orbFloat3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -50px) scale(1.2); }
        }

        @keyframes orbFloat4 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(-60px, -20px) scale(0.9); }
          75% { transform: translate(20px, 60px) scale(1.1); }
        }

        @media (max-width: 768px) {
          .particle {
            width: 2px;
            height: 2px;
          }
          .matrix-line {
            font-size: 10px;
          }
          .hexagon {
            width: 8px;
            height: 8px;
          }
        }
      `}</style>
    </div>
  )
}

export default CyberBackground