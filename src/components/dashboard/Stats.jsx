import { useState, useEffect } from 'react'

const Stats = ({ simulationState }) => {
  const [animatedStats, setAnimatedStats] = useState({
    threats: 0,
    blocked: 0,
    vulnerabilities: 0,
    uptime: 0
  })
  const [pulseStates, setPulseStates] = useState({
    threats: false,
    blocked: false,
    vulnerabilities: false,
    uptime: false
  })

  const defaultState = {
    redScore: 1247,
    blueScore: 2156,
    totalThreats: 89,
    blockedThreats: 67,
    vulnerabilities: 23,
    systemUptime: 98.7
  }
  const state = simulationState || defaultState

  const calculateStats = () => {
    const baseThreats = state.totalThreats || Math.floor(state.redScore / 14) + 45
    const baseBlocked = state.blockedThreats || Math.floor(state.blueScore / 32) + 28
    const baseVulns = state.vulnerabilities || Math.floor((state.redScore - state.blueScore) / 50) + 15
    const baseUptime = state.systemUptime || Math.max(85, 100 - Math.floor(state.redScore / 200))
    
    return {
      threats: Math.max(0, baseThreats),
      blocked: Math.max(0, baseBlocked),
      vulnerabilities: Math.max(0, baseVulns),
      uptime: Math.min(100, Math.max(0, baseUptime))
    }
  }

  const targetStats = calculateStats()

  useEffect(() => {
    setAnimatedStats(targetStats)
  }, [])

  useEffect(() => {
    const animateValue = (key, target, current) => {
      if (Math.abs(current - target) > 0) {
        const increment = target > current ? 1 : -1
        const timer = setTimeout(() => {
          setAnimatedStats(prev => {
            const newValue = prev[key] + increment
            if (Math.abs(newValue - target) <= 1) {
              setPulseStates(prev => ({ ...prev, [key]: true }))
              setTimeout(() => setPulseStates(prev => ({ ...prev, [key]: false })), 300)
              return { ...prev, [key]: target }
            }
            return { ...prev, [key]: newValue }
          })
        }, 80)
        return timer
      }
    }

    const timers = []
    Object.keys(targetStats).forEach(key => {
      const timer = animateValue(key, targetStats[key], animatedStats[key])
      if (timer) timers.push(timer)
    })

    return () => timers.forEach(timer => clearTimeout(timer))
  }, [targetStats, animatedStats])

  const threatLevel = animatedStats.threats > 70 ? 'HIGH' : 
                     animatedStats.threats > 40 ? 'MEDIUM' : 'LOW'
  const threatColor = threatLevel === 'HIGH' ? 'text-red-400' :
                     threatLevel === 'MEDIUM' ? 'text-yellow-400' : 'text-green-400'
  
  const blockRate = animatedStats.threats > 0 ? Math.floor((animatedStats.blocked / animatedStats.threats) * 100) : 100
  const criticalVulns = Math.floor(animatedStats.vulnerabilities * 0.3)

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      <div className="flex-shrink-0 mb-3 sm:mb-4">
        <div className="flex items-center gap-2 text-purple-400">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-500 rounded flex items-center justify-center">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl font-bold">Security Analytics</h2>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 min-h-0">
        
        <div className="stat-card relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-orange-600/3 to-red-500/5 rounded-lg blur-sm"></div>
          <div className="absolute inset-0 bg-red-500/2 rounded-lg animate-pulse"></div>
          
          <div className="relative border-2 border-red-500/30 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 sm:p-4 text-center h-full hover:border-red-400/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-red-400/60 rounded-tr-lg"></div>
            
            <div className="flex justify-center mb-2">
              <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                </svg>
              </div>
            </div>

            <div className={`mb-2 ${pulseStates.threats ? 'animate-bounce' : ''}`}>
              <div className="text-red-400 text-2xl sm:text-3xl font-bold font-mono">
                {animatedStats.threats}
              </div>
            </div>

            <div className="text-xs sm:text-sm text-gray-400 mb-1">Threats Detected</div>
            <div className={`text-xs font-semibold ${threatColor}`}>
              {threatLevel} RISK
            </div>

            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></div>
          </div>
        </div>

        <div className="stat-card relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-emerald-600/3 to-green-500/5 rounded-lg blur-sm"></div>
          <div className="absolute inset-0 bg-green-500/2 rounded-lg animate-pulse"></div>
          
          <div className="relative border-2 border-green-500/30 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 sm:p-4 text-center h-full hover:border-green-400/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-green-400/60 rounded-tr-lg"></div>
            
            <div className="flex justify-center mb-2">
              <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11.207 8.5a1 1 0 00-1.414-1.414L6.586 10.293a.5.5 0 01-.707 0l-.879-.879a1 1 0 00-1.414 1.414l.879.879A2.5 2.5 0 008 13.207l3.207-3.207z" clipRule="evenodd"/>
                </svg>
              </div>
            </div>

            <div className={`mb-2 ${pulseStates.blocked ? 'animate-bounce' : ''}`}>
              <div className="text-green-400 text-2xl sm:text-3xl font-bold font-mono">
                {animatedStats.blocked}
              </div>
            </div>

            <div className="text-xs sm:text-sm text-gray-400 mb-1">Threats Blocked</div>
            <div className="text-xs font-semibold text-green-400">
              {blockRate}% SUCCESS
            </div>

            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></div>
          </div>
        </div>

        <div className="stat-card relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-orange-600/3 to-yellow-500/5 rounded-lg blur-sm"></div>
          <div className="absolute inset-0 bg-yellow-500/2 rounded-lg animate-pulse"></div>
          
          <div className="relative border-2 border-yellow-500/30 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 sm:p-4 text-center h-full hover:border-yellow-400/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-yellow-400/60 rounded-tr-lg"></div>
            
            <div className="flex justify-center mb-2">
              <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                </svg>
              </div>
            </div>

            <div className={`mb-2 ${pulseStates.vulnerabilities ? 'animate-bounce' : ''}`}>
              <div className="text-yellow-400 text-2xl sm:text-3xl font-bold font-mono">
                {animatedStats.vulnerabilities}
              </div>
            </div>

            <div className="text-xs sm:text-sm text-gray-400 mb-1">Vulnerabilities</div>
            <div className="text-xs font-semibold text-orange-400">
              {criticalVulns} CRITICAL
            </div>

            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-ping"></div>
          </div>
        </div>

        <div className="stat-card relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-600/3 to-cyan-500/5 rounded-lg blur-sm"></div>
          <div className="absolute inset-0 bg-cyan-500/2 rounded-lg animate-pulse"></div>
          
          <div className="relative border-2 border-cyan-500/30 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 sm:p-4 text-center h-full hover:border-cyan-400/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-cyan-400/60 rounded-tr-lg"></div>
            
            <div className="flex justify-center mb-2">
              <div className="w-8 h-8 bg-cyan-500/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                </svg>
              </div>
            </div>

            <div className={`mb-2 ${pulseStates.uptime ? 'animate-bounce' : ''}`}>
              <div className="text-cyan-400 text-2xl sm:text-3xl font-bold font-mono">
                {animatedStats.uptime.toFixed(1)}%
              </div>
            </div>

            <div className="text-xs sm:text-sm text-gray-400 mb-1">System Uptime</div>
            <div className={`text-xs font-semibold ${
              animatedStats.uptime >= 99 ? 'text-green-400' :
              animatedStats.uptime >= 95 ? 'text-yellow-400' : 'text-red-400'
            }`}>
              {animatedStats.uptime >= 99 ? 'EXCELLENT' :
               animatedStats.uptime >= 95 ? 'GOOD' : 'DEGRADED'}
            </div>

            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></div>
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 mt-3 sm:mt-4">
        <div className="bg-slate-900/60 backdrop-blur-sm border border-gray-700/50 rounded-lg p-2 sm:p-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-xs sm:text-sm">
            <div className="text-center">
              <div className="text-gray-400">Active Monitoring</div>
              <div className="text-green-400 font-semibold">24/7 ONLINE</div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">Response Time</div>
              <div className="text-cyan-400 font-semibold">&lt;2ms AVG</div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">Last Incident</div>
              <div className="text-yellow-400 font-semibold">4h 23m AGO</div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">Security Level</div>
              <div className="text-purple-400 font-semibold">ENHANCED</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .stat-card {
          min-height: 140px;
        }
        
        @media (min-width: 640px) {
          .stat-card {
            min-height: 160px;
          }
        }

        @media (min-width: 1024px) {
          .stat-card {
            min-height: 180px;
          }
        }

        .animate-pulse,
        .animate-ping,
        .animate-bounce {
          will-change: transform, opacity;
        }
        
        .group:hover .animate-pulse {
          animation-duration: 1s;
        }
        
        @media (max-width: 640px) {
          .text-2xl {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  )
}

export default Stats