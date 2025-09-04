import { useState } from 'react'

const TechniqueCard = ({ technique, onClick, isActive }) => {
  const [hover, setHover] = useState(false)

  return (
    <div
      className={`technique-card relative cursor-pointer select-none mb-2 p-2 rounded border ${isActive ? 'border-cyan-400 bg-cyan-500/10 text-cyan-200' : 'border-gray-700 bg-slate-900/60 hover:bg-slate-800/60'} transition-colors`}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick?.() }}
      aria-label={`Technique ${technique}`}
    >
      <div className="text-sm font-medium truncate">{technique}</div>
      {hover && (
        <div className="absolute left-full top-0 ml-2 w-64 p-3 rounded-lg bg-slate-900/95 border border-cyan-500/30 shadow-xl z-10">
          <div className="text-cyan-300 text-sm font-semibold mb-1">{technique}</div>
          <div className="text-gray-300 text-xs">Brief info and detection tips will appear here. Click for details.</div>
        </div>
      )}
    </div>
  )
}

export default TechniqueCard