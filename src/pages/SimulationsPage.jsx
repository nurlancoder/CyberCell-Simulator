import CyberBackground from '../components/layout/CyberBackground'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import NetworkGraph from '../components/simulation/NetworkGraph'
import Controls from '../components/simulation/Controls'
import Scoreboard from '../components/dashboard/Scoreboard'
import { useSimulation } from '../hooks/useSimulation'

const SimulationsPage = () => {
  const { simulationState, playPause, nextStep, resetSim, changeSpeed } = useSimulation()

  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 overflow-hidden">
      <CyberBackground />
      <Header simulationState={simulationState} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-panel h-[500px]">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-cyber-blue rounded flex items-center justify-center">📡</span>Live Simulation</h2>
            <NetworkGraph simulationState={simulationState} />
            <Controls simulationState={simulationState} onPlayPause={playPause} onNextStep={nextStep} onReset={resetSim} onChangeSpeed={changeSpeed} />
          </div>
          <div className="glass-panel h-[500px]">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><span className="w-6 h-6 bg-cyber-blue rounded flex items-center justify-center">🏆</span>Scoreboard</h2>
            <Scoreboard simulationState={simulationState} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default SimulationsPage


