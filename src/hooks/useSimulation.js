import { useState, useEffect, useCallback } from 'react'
import useWebSocket from './useWebSocket'

const mitreData = {
  'Initial Access': ['T1566.001', 'T1190', 'T1133', 'T1078'],
  'Execution': ['T1059.001', 'T1203', 'T1053', 'T1047'],
  'Persistence': ['T1547.001', 'T1136', 'T1543', 'T1505'],
  'Privilege Escalation': ['T1548.002', 'T1055', 'T1134', 'T1068'],
  'Defense Evasion': ['T1562.001', 'T1070', 'T1027', 'T1036'],
  'Credential Access': ['T1110', 'T1555', 'T1003', 'T1558'],
  'Discovery': ['T1083', 'T1018', 'T1057', 'T1082'],
  'Lateral Movement': ['T1021.001', 'T1550', 'T1563', 'T1080'],
  'Collection': ['T1560', 'T1005', 'T1113', 'T1039'],
  'Command and Control': ['T1071.001', 'T1573', 'T1095', 'T1105'],
  'Exfiltration': ['T1041', 'T1020', 'T1048', 'T1567'],
  'Impact': ['T1486', 'T1490', 'T1485', 'T1529']
}

export const useSimulation = () => {
  const { connected, state: wsState, lastEvent, play, pause, reset, setSpeed } = useWebSocket()
  const [simulationState, setSimulationState] = useState({
    isPlaying: false,
    currentStep: 0,
    speed: 1,
    redScore: 1247,
    blueScore: 2156,
    activeTechniques: new Set()
  })

  const [activeTechnique, setActiveTechnique] = useState(null)

  const runSimulation = useCallback(() => {
    if (!simulationState.isPlaying) return

    const timer = setTimeout(() => {
      setSimulationState(prev => {
        const newTechniques = new Set(prev.activeTechniques)
        const techniqueIds = Object.values(mitreData).flat()
        const randomTechnique = techniqueIds[Math.floor(Math.random() * techniqueIds.length)]
        
        newTechniques.add(randomTechnique)
        
        setTimeout(() => {
          setSimulationState(current => {
            const updatedTechniques = new Set(current.activeTechniques)
            updatedTechniques.delete(randomTechnique)
            return { ...current, activeTechniques: updatedTechniques }
          })
        }, 3000)

        return {
          ...prev,
          currentStep: prev.currentStep + 1,
          activeTechniques: newTechniques,
          redScore: prev.redScore + Math.floor(Math.random() * 50),
          blueScore: prev.blueScore + Math.floor(Math.random() * 75)
        }
      })

      runSimulation()
    }, 3000 / simulationState.speed)

    return () => clearTimeout(timer)
  }, [simulationState.isPlaying, simulationState.speed])

  useEffect(() => {
    if (connected) return
    runSimulation()
  }, [runSimulation])

  useEffect(() => {
    if (!connected) return
    setSimulationState(prev => ({
      ...prev,
      isPlaying: wsState.isPlaying,
      speed: wsState.speedMultiplier,
      redScore: wsState.redScore,
      blueScore: wsState.blueScore
    }))
  }, [connected, wsState])

  useEffect(() => {
    if (!connected || !lastEvent) return
    setSimulationState(prev => {
      const newActive = new Set(prev.activeTechniques)
      newActive.add(lastEvent.techniqueId)
      setTimeout(() => {
        setSimulationState(current => {
          const updated = new Set(current.activeTechniques)
          updated.delete(lastEvent.techniqueId)
          return { ...current, activeTechniques: updated }
        })
      }, 3000)
      return {
        ...prev,
        currentStep: prev.currentStep + 1,
        redScore: lastEvent.redScore,
        blueScore: lastEvent.blueScore,
        activeTechniques: newActive
      }
    })
  }, [connected, lastEvent])

  const playPause = () => {
    if (connected) {
      if (simulationState.isPlaying) pause()
      else play()
    }
    setSimulationState(prev => ({ ...prev, isPlaying: !prev.isPlaying }))
  }

  const nextStep = () => {
    setSimulationState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }))
  }

  const resetSim = () => {
    if (connected) reset()
    setSimulationState(prev => ({ 
      ...prev, 
      currentStep: 0, 
      activeTechniques: new Set(),
      isPlaying: false 
    }))
  }

  const changeSpeed = () => {
    const speeds = [0.5, 1, 2, 4]
    const currentIndex = speeds.indexOf(simulationState.speed)
    const nextIndex = (currentIndex + 1) % speeds.length
    const next = speeds[nextIndex]
    if (connected) setSpeed(next)
    setSimulationState(prev => ({ ...prev, speed: next }))
  }

  return {
    simulationState,
    playPause,
    nextStep,
    resetSim,
    changeSpeed,
    activeTechnique,
    setActiveTechnique
  }
}