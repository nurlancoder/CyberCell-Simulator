import { useEffect, useState } from 'react'
import { generateMitreExplanation } from '../../services/openai'

const TechniqueDetails = ({ technique, onClose }) => {
  const [aiText, setAiText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError('')
        const text = await generateMitreExplanation(technique)
        setAiText(text)
      } catch {
        setError('AI açıqlaması yüklənmədi.')
      } finally {
        setLoading(false)
      }
    }
    if (technique) load()
  }, [technique])

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-cyber-darker/90 backdrop-blur-md border border-cyan-500/30 rounded-xl p-6 max-w-3xl w-full max-h-[85vh] overflow-y-auto relative" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
        >
          ×
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
            <span className="text-cyan-400 text-xl">ℹ️</span>
          </div>
          <h2 className="text-2xl font-bold text-cyan-400">{technique}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 bg-slate-900/70 border border-gray-700/60 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg">Technique Overview</h3>
                {loading && <span className="text-xs text-gray-400 animate-pulse">Loading AI…</span>}
              </div>
              {error ? (
                <div className="text-red-400 text-sm">{error}</div>
              ) : (
                <div className="prose prose-invert max-w-none whitespace-pre-wrap text-gray-300 text-sm leading-relaxed">
                  {aiText || 'AI açıqlaması üçün gözləyin…'}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/70 border border-gray-700/60 rounded-lg">
                <h3 className="font-bold mb-2">Detection Signals</h3>
                <ul className="text-gray-300 text-sm list-disc ml-4 space-y-1">
                  <li>Process creation with suspicious flags</li>
                  <li>Network egress to rare destinations</li>
                  <li>Unusual parent-child process chains</li>
                </ul>
              </div>
              <div className="p-4 bg-slate-900/70 border border-gray-700/60 rounded-lg">
                <h3 className="font-bold mb-2">Mitigations</h3>
                <ul className="text-gray-300 text-sm list-disc ml-4 space-y-1">
                  <li>Application control and allow-listing</li>
                  <li>Network segmentation</li>
                  <li>Hardening baseline policies</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-slate-900/70 border border-gray-700/60 rounded-lg">
              <h3 className="font-bold mb-2">Metadata</h3>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                <div className="text-gray-400">Platforms</div>
                <div>Windows, Linux, macOS</div>
                <div className="text-gray-400">Tactic</div>
                <div>Various</div>
                <div className="text-gray-400">Data Sources</div>
                <div>Process, Network, File</div>
              </div>
            </div>
            <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <h3 className="font-bold text-cyan-300 mb-2">Blue Team Tips</h3>
              <ul className="text-sm text-cyan-100/90 list-disc ml-4 space-y-1">
                <li>Create hunt queries based on parent-child anomalies</li>
                <li>Alert on rare outbound ports and destinations</li>
                <li>Correlate with authentication events</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TechniqueDetails