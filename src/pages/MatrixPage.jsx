import CyberBackground from '../components/layout/CyberBackground'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import Matrix from '../components/mitre/Matrix'
import TechniqueDetails from '../components/modals/TechniqueDetails'
import { useMitreData } from '../hooks/useMitreData'
import { useSimulation } from '../hooks/useSimulation'
import { useState } from 'react'

const MatrixPage = () => {
  const { techniques, isLoading } = useMitreData()
  const { simulationState, activeTechnique, setActiveTechnique } = useSimulation()
  const [showDetails, setShowDetails] = useState(false)
  const [query, setQuery] = useState('')
  const [filtered, setFiltered] = useState({})

  const handleTechniqueClick = (technique) => { setActiveTechnique(technique); setShowDetails(true) }

  if (isLoading) return <div className="min-h-screen bg-cyber-dark flex items-center justify-center text-cyan-400">Loading…</div>

  const onSearch = (val) => {
    setQuery(val)
    const q = val.trim().toLowerCase()
    if (!q) { setFiltered(techniques); return }
    const result = Object.fromEntries(
      Object.entries(techniques).map(([tactic, list]) => [
        tactic,
        list.filter(t => t.toLowerCase().includes(q))
      ])
    )
    setFiltered(result)
  }

  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 overflow-hidden">
      <CyberBackground />
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 lg:p-6">
          <div className="glass-panel">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">MITRE ATT&CK Matrix</h2>
              <div className="flex items-center gap-2">
                <input
                  value={query}
                  onChange={e => onSearch(e.target.value)}
                  placeholder="Search techniques..."
                  className="bg-slate-900/70 border border-gray-700/60 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-cyan-400 w-64"
                />
              </div>
            </div>
            <Matrix techniques={query ? filtered : techniques} onTechniqueClick={handleTechniqueClick} activeTechniques={simulationState.activeTechniques} />
          </div>
        </main>
      </div>

      {showDetails && activeTechnique && (
        <TechniqueDetails technique={activeTechnique} onClose={() => setShowDetails(false)} />
      )}
    </div>
  )
}

export default MatrixPage


