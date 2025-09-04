import CyberBackground from '../components/layout/CyberBackground'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import Matrix from '../components/mitre/Matrix'
import NetworkGraph from '../components/simulation/NetworkGraph'
import Controls from '../components/simulation/Controls'
import Scoreboard from '../components/dashboard/Scoreboard'
import AlertSystem from '../components/simulation/AlertSystem'
import TechniqueDetails from '../components/modals/TechniqueDetails'
import { useSimulation } from '../hooks/useSimulation'
import { useMitreData } from '../hooks/useMitreData'
import { useState } from 'react'

const DashboardPage = () => {
  const { techniques, isLoading } = useMitreData()
  const {
    simulationState,
    playPause,
    nextStep,
    resetSim,
    changeSpeed,
    activeTechnique,
    setActiveTechnique
  } = useSimulation()

  const [showDetails, setShowDetails] = useState(false)
  const handleTechniqueClick = (technique) => { setActiveTechnique(technique); setShowDetails(true) }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cyber-dark flex items-center justify-center">
        <div className="text-cyber-blue text-xl">Loading MITRE ATT&CK Data...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 overflow-hidden">
      <CyberBackground />
      <Header simulationState={simulationState} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:row-span-2 glass-panel h-[800px]">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-cyber-blue rounded flex items-center justify-center">🎯</span>MITRE ATT&CK Matrix</h2>
            <Matrix techniques={techniques} onTechniqueClick={handleTechniqueClick} activeTechniques={simulationState.activeTechniques} />
          </div>
          <div className="glass-panel h-[400px]">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-cyber-blue rounded flex items-center justify-center">📊</span>Real-Time Attack Simulation</h2>
            <NetworkGraph simulationState={simulationState} />
            <Controls simulationState={simulationState} onPlayPause={playPause} onNextStep={nextStep} onReset={resetSim} onChangeSpeed={changeSpeed} />
          </div>
          <div className="glass-panel h-[380px]">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-cyber-blue rounded flex items-center justify-center">🏆</span>Team Performance</h2>
            <Scoreboard simulationState={simulationState} />
          </div>
        </main>
      </div>
      <AlertSystem />
      {showDetails && activeTechnique && (
        <TechniqueDetails technique={activeTechnique} onClose={() => setShowDetails(false)} />
      )}
    </div>
  )
}

export default DashboardPage


