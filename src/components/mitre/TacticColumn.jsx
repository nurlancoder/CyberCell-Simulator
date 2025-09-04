import TechniqueCard from './TechniqueCard'

const TacticColumn = ({ tactic, techniques, onTechniqueClick, activeTechniques }) => {
  return (
    <div className="tactic-column bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-2 min-h-full">
      <div className="tactic-header bg-cyan-500 text-cyber-dark py-1 px-2 rounded text-xs font-bold text-center mb-2">
        {tactic}
      </div>
      {techniques.map(technique => (
        <TechniqueCard
          key={technique}
          technique={technique}
          onClick={() => onTechniqueClick(technique)}
          isActive={activeTechniques.has(technique)}
        />
      ))}
    </div>
  )
}

export default TacticColumn