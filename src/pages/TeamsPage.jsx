import CyberBackground from '../components/layout/CyberBackground'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'

const TeamsPage = () => {
  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 overflow-hidden">
      <CyberBackground />
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4 lg:p-6 grid grid-cols-1 gap-6">
          <div className="glass-panel">
            <h2 className="text-xl font-bold mb-4">Teams & Roles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Red Team', desc: 'Adversary simulation and attack emulation' },
                { name: 'Blue Team', desc: 'Detection engineering and incident response' },
                { name: 'Purple Team', desc: 'Collaborative validation and tuning' }
              ].map(team => (
                <div key={team.name} className="p-4 rounded-lg border border-gray-700/60 bg-slate-900/70">
                  <div className="text-lg font-semibold text-cyan-300">{team.name}</div>
                  <div className="text-gray-300 text-sm mt-1">{team.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default TeamsPage


