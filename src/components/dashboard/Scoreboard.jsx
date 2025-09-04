import { useState, useEffect } from 'react'

const Scoreboard = ({ simulationState }) => {
  const [animatedRedScore, setAnimatedRedScore] = useState(0)
  const [animatedBlueScore, setAnimatedBlueScore] = useState(0)
  const [pulseAnimation, setPulseAnimation] = useState({ red: false, blue: false })

  const defaultState = {
    redScore: 1247,
    blueScore: 2156
  }
  const state = simulationState || defaultState

  const redProgress = Math.min(100, Math.floor(state.redScore / 50))
  const blueProgress = Math.min(100, Math.floor(state.blueScore / 60))

  useEffect(() => {
    setAnimatedRedScore(redProgress)
    setAnimatedBlueScore(blueProgress)
  }, [])

  useEffect(() => {
    const animateScore = (targetScore, currentScore, setScore, teamColor) => {
      if (Math.abs(currentScore - targetScore) > 0) {
        const increment = targetScore > currentScore ? 1 : -1
        const timer = setTimeout(() => {
          setScore(prev => {
            const newScore = prev + increment
            if (Math.abs(newScore - targetScore) <= 1) {
              setPulseAnimation(prev => ({ ...prev, [teamColor]: true }))
              setTimeout(() => setPulseAnimation(prev => ({ ...prev, [teamColor]: false })), 200)
              return targetScore
            }
            return newScore
          })
        }, 50)
        return timer
      }
    }

    const redTimer = animateScore(redProgress, animatedRedScore, setAnimatedRedScore, 'red')
    const blueTimer = animateScore(blueProgress, animatedBlueScore, setAnimatedBlueScore, 'blue')

    return () => {
      if (redTimer) clearTimeout(redTimer)
      if (blueTimer) clearTimeout(blueTimer)
    }
  }, [redProgress, blueProgress, animatedRedScore, animatedBlueScore])

  const redAttacks = Math.floor(state.redScore / 52) + 24
  const blueDefenses = Math.floor(state.blueScore / 61) + 34
  const redSuccessRate = Math.min(100, Math.max(0, redProgress + 4))
  const blueBlockRate = Math.min(100, Math.max(0, blueProgress + 2))

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      <div className="flex-shrink-0 mb-3 sm:mb-4">
        <div className="flex items-center gap-2 text-cyan-400">
          <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-500 rounded flex items-center justify-center">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl font-bold">Team Performance</h2>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-h-0">
        
        <div className="team-panel red-team group relative flex flex-col min-h-0">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-red-600/3 to-pink-500/5 rounded-lg blur-sm"></div>
          <div className="absolute inset-0 bg-red-500/2 rounded-lg animate-pulse"></div>
          
          <div className="relative flex-1 border-2 border-red-500/30 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 sm:p-4 text-center overflow-hidden hover:border-red-400/50 transition-all duration-300">
            
            <div className="absolute top-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-l-2 border-t-2 border-red-400/60 rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-r-2 border-t-2 border-red-400/60 rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-l-2 border-b-2 border-red-400/60 rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-r-2 border-b-2 border-red-400/60 rounded-br-lg"></div>

            <div className="flex items-center justify-center gap-2 mb-2 sm:mb-3">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <h3 className="text-base sm:text-lg font-bold text-red-400">Red Team</h3>
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            </div>

            <div className={`mb-2 sm:mb-3 ${pulseAnimation.red ? 'animate-bounce' : ''}`}>
              <div className="text-red-400 text-3xl sm:text-4xl lg:text-5xl font-bold font-mono leading-none">
                {animatedRedScore}%
              </div>
              <div className="text-red-300/70 text-xs sm:text-sm mt-1">
                Score: {state.redScore.toLocaleString()}
              </div>
            </div>

            <div className="mb-2 sm:mb-3">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Progress</span>
                <span>{animatedRedScore}%</span>
              </div>
              <div className="w-full h-2 sm:h-3 bg-gray-800/80 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-red-500 to-pink-500 h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${animatedRedScore}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-800/40 rounded p-2 sm:p-3">
              <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
                <div>
                  <div className="text-red-400 font-bold text-sm sm:text-base">{redAttacks}</div>
                  <div className="text-gray-500 text-xs">Attacks</div>
                </div>
                <div>
                  <div className="text-red-400 font-bold text-sm sm:text-base">{redSuccessRate}%</div>
                  <div className="text-gray-500 text-xs">Success</div>
                </div>
              </div>
            </div>

            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></div>
          </div>
        </div>

        <div className="team-panel blue-team group relative flex flex-col min-h-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-600/3 to-blue-500/5 rounded-lg blur-sm"></div>
          <div className="absolute inset-0 bg-cyan-500/2 rounded-lg animate-pulse"></div>
          
          <div className="relative flex-1 border-2 border-cyan-500/30 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 sm:p-4 text-center overflow-hidden hover:border-cyan-400/50 transition-all duration-300">
            
            <div className="absolute top-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-l-2 border-t-2 border-cyan-400/60 rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-r-2 border-t-2 border-cyan-400/60 rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 sm:w-4 sm:h-4 border-l-2 border-b-2 border-cyan-400/60 rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 border-r-2 border-b-2 border-cyan-400/60 rounded-br-lg"></div>

            <div className="flex items-center justify-center gap-2 mb-2 sm:mb-3">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
              <h3 className="text-base sm:text-lg font-bold text-cyan-400">Blue Team</h3>
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
            </div>

            <div className={`mb-2 sm:mb-3 ${pulseAnimation.blue ? 'animate-bounce' : ''}`}>
              <div className="text-cyan-400 text-3xl sm:text-4xl lg:text-5xl font-bold font-mono leading-none">
                {animatedBlueScore}%
              </div>
              <div className="text-cyan-300/70 text-xs sm:text-sm mt-1">
                Score: {state.blueScore.toLocaleString()}
              </div>
            </div>

            <div className="mb-2 sm:mb-3">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Progress</span>
                <span>{animatedBlueScore}%</span>
              </div>
              <div className="w-full h-2 sm:h-3 bg-gray-800/80 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${animatedBlueScore}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-800/40 rounded p-2 sm:p-3">
              <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
                <div>
                  <div className="text-cyan-400 font-bold text-sm sm:text-base">{blueDefenses}</div>
                  <div className="text-gray-500 text-xs">Defenses</div>
                </div>
                <div>
                  <div className="text-cyan-400 font-bold text-sm sm:text-base">{blueBlockRate}%</div>
                  <div className="text-gray-500 text-xs">Block Rate</div>
                </div>
              </div>
            </div>

            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .team-panel {
          min-height: 200px;
        }
        
        @media (min-width: 768px) {
          .team-panel {
            min-height: 250px;
            max-height: 350px;
          }
        }

        @media (min-width: 1024px) {
          .team-panel {
            min-height: 280px;
            max-height: 400px;
          }
        }

        .animate-pulse,
        .animate-ping,
        .animate-bounce {
          will-change: transform, opacity;
        }
        
        .grid > * {
          height: fit-content;
        }

        @media (max-width: 640px) {
          .text-3xl {
            font-size: 1.875rem;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .text-4xl {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  )
}

export default Scoreboard