import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/matrix', label: 'MITRE Matrix', icon: '🧩' },
  { to: '/simulations', label: 'Simulations', icon: '🎮' },
  { to: '/analytics', label: 'Analytics', icon: '📈' },
  { to: '/teams', label: 'Teams', icon: '👥' }
]

const Sidebar = () => {
  const [open, setOpen] = useState(false)

  return (
    <aside className={`fixed lg:static z-40 top-16 left-0 h-[calc(100vh-4rem)] w-64 transform ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} transition-transform duration-300 bg-slate-900/70 backdrop-blur-md border-r border-cyan-500/20`}> 
      <div className="p-3 lg:p-4">
        <nav className="space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-lg border ${isActive ? 'border-cyan-400/40 bg-cyan-500/10 text-cyan-300' : 'border-transparent text-gray-300 hover:bg-white/5 hover:border-white/10'}`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <button onClick={() => setOpen(!open)} className="lg:hidden absolute -right-10 top-4 w-8 h-8 rounded-full bg-slate-800 border border-cyan-500/30 text-gray-300">≡</button>
    </aside>
  )
}

export default Sidebar


