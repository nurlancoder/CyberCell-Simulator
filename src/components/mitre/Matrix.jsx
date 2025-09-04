import TacticColumn from './TacticColumn'

const Matrix = ({ techniques, onTechniqueClick, activeTechniques }) => {
  return (
    <div className="tactics-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 h-[calc(100%-60px)] overflow-y-auto">
      {Object.entries(techniques).map(([tactic, techniques]) => (
        <TacticColumn
          key={tactic}
          tactic={tactic}
          techniques={techniques}
          onTechniqueClick={onTechniqueClick}
          activeTechniques={activeTechniques}
        />
      ))}
    </div>
  )
}

export default Matrix