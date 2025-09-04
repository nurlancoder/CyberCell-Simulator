import { Outlet } from 'react-router-dom'
import CyberBackground from './components/layout/CyberBackground'

function App() {
  return (
    <div className="min-h-screen bg-cyber-dark text-gray-100 overflow-hidden">
      <CyberBackground />
      <Outlet />
    </div>
  )
}

export default App