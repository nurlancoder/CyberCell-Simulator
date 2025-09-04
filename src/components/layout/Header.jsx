import { useState, useEffect } from 'react'

const Header = ({ simulationState }) => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString())
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const defaultState = {
    redScore: 15420,
    blueScore: 18760
  }
  const state = simulationState || defaultState

  return (
    <header className="header bg-gradient-to-r from-slate-900/95 via-blue-900/90 to-slate-900/95 backdrop-blur-xl border-b border-cyan-500/30 shadow-lg shadow-cyan-500/10 py-3 px-4 md:px-8 sticky top-0 z-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      <div className="header-content relative flex justify-between items-center max-w-7xl mx-auto">
        <div className="logo-section flex items-center gap-4">
          <div className="logo-icon w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <svg className="w-6 h-6 md:w-7 md:h-7 text-slate-900" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          
          <div className="logo-text">
            <h1 className="logo text-xl md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300 bg-clip-text text-transparent hover:from-cyan-300 hover:to-emerald-300 transition-all duration-300 cursor-pointer">
              CyberCell Simulator
            </h1>
            <p className="text-xs text-gray-400 hidden md:block">Advanced Cybersecurity Training Platform</p>
          </div>
        </div>

        <div className="header-stats hidden lg:flex gap-6 xl:gap-8 items-center">
          <div className="stat-item group cursor-pointer">
            <div className="stat-card bg-red-500/10 border border-red-500/30 rounded-lg p-4 hover:bg-red-500/20 hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/25">
              <div className="stat-value text-red-400 text-xl xl:text-2xl font-bold group-hover:text-red-300 transition-colors">
                {state.redScore.toLocaleString()}
              </div>
              <div className="stat-label text-gray-400 text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                Red Team
              </div>
            </div>
          </div>

          <div className="vs-indicator text-gray-500 text-lg font-bold animate-pulse">VS</div>

          <div className="stat-item group cursor-pointer">
            <div className="stat-card bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25">
              <div className="stat-value text-blue-400 text-xl xl:text-2xl font-bold group-hover:text-blue-300 transition-colors">
                {state.blueScore.toLocaleString()}
              </div>
              <div className="stat-label text-gray-400 text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                Blue Team
              </div>
            </div>
          </div>

          <div className="stat-item group cursor-pointer">
            <div className="stat-card bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/25">
              <div className="stat-value flex items-center gap-2 text-emerald-400 text-lg xl:text-xl font-mono group-hover:text-emerald-300 transition-colors">
                <span>{currentTime}</span>
                <span className="status-indicator w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              </div>
              <div className="stat-label text-gray-400 text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                Live Status
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-slate-800/50 border border-gray-700 hover:bg-slate-700/50 transition-colors"
        >
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <div className={`mobile-stats lg:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="pt-4 pb-2 px-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="stat-card bg-red-500/10 border border-red-500/30 rounded-lg p-4">
              <div className="stat-value text-red-400 text-xl font-bold">
                {state.redScore.toLocaleString()}
              </div>
              <div className="stat-label text-gray-400 text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                Red Team Score
              </div>
            </div>

            <div className="stat-card bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <div className="stat-value text-blue-400 text-xl font-bold">
                {state.blueScore.toLocaleString()}
              </div>
              <div className="stat-label text-gray-400 text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                Blue Team Score
              </div>
            </div>
          </div>

          <div className="stat-card bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 mt-4">
            <div className="stat-value flex items-center justify-center gap-2 text-emerald-400 text-lg font-mono">
              <span>{currentTime}</span>
              <span className="status-indicator w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            </div>
            <div className="stat-label text-gray-400 text-sm text-center flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              System Live Status
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes glitch {
          0% { transform: translateX(0); }
          20% { transform: translateX(-2px); }
          40% { transform: translateX(2px); }
          60% { transform: translateX(-2px); }
          80% { transform: translateX(2px); }
          100% { transform: translateX(0); }
        }
        
        .logo:hover {
          animation: glitch 0.3s ease-in-out;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        @media (max-width: 768px) {
          .logo {
            font-size: 1.25rem;
          }
        }
      `}</style>
    </header>
  )
}

export default Header