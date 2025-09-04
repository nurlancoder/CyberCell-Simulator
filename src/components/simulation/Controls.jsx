const Controls = ({ simulationState, onPlayPause, onNextStep, onReset, onChangeSpeed }) => {
  return (
    <div className="simulation-controls flex justify-center gap-4 mt-4">
      <button 
        className="control-btn bg-gradient-to-r from-cyan-500 to-emerald-500 text-white py-2 px-4 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-95"
        onClick={onPlayPause}
      >
        {simulationState.isPlaying ? '⏸️ Pause' : '▶️ Play'}
      </button>
      <button 
        className="control-btn bg-gradient-to-r from-cyan-500 to-emerald-500 text-white py-2 px-4 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-95"
        onClick={onNextStep}
      >
        ⏭️ Step
      </button>
      <button 
        className="control-btn bg-gradient-to-r from-cyan-500 to-emerald-500 text-white py-2 px-4 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-95"
        onClick={onReset}
      >
        🔄 Reset
      </button>
      <button 
        className="control-btn bg-gradient-to-r from-cyan-500 to-emerald-500 text-white py-2 px-4 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 active:scale-95"
        onClick={onChangeSpeed}
      >
        ⚡ {simulationState.speed}x
      </button>
    </div>
  )
}

export default Controls