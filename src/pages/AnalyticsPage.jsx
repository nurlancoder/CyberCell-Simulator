import CyberBackground from '../components/layout/CyberBackground'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import Stats from '../components/dashboard/Stats'
import AnalyticsCharts from '../components/dashboard/AnalyticsCharts'
import { useSimulation } from '../hooks/useSimulation'

const AnalyticsPage = () => {
  const { simulationState } = useSimulation()

  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 overflow-hidden">
      <CyberBackground />
      <Header simulationState={simulationState} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 gap-6">
          <div className="glass-panel">
            <h2 className="text-xl font-bold mb-4">Security Analytics</h2>
            <Stats simulationState={simulationState} />
          </div>
          <div className="glass-panel">
            <h2 className="text-xl font-bold mb-4">Attack & Team Performance</h2>
            <AnalyticsCharts simulationState={simulationState} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AnalyticsPage


