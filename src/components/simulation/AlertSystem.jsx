import { useState, useEffect } from 'react'
import useWebSocket from '../../hooks/useWebSocket'

const AlertSystem = () => {
  const [alerts, setAlerts] = useState([])

  const { connected, lastEvent } = useWebSocket()

  useEffect(() => {
    const alertTypes = [
      { severity: 'high', title: 'Suspicious Process Execution', message: 'PowerShell execution detected with encoded commands' },
      { severity: 'medium', title: 'Network Anomaly', message: 'Unusual outbound connection to external IP' },
      { severity: 'low', title: 'File System Change', message: 'New files created in system directory' },
      { severity: 'high', title: 'Privilege Escalation', message: 'User account elevated to administrator' },
      { severity: 'medium', title: 'Data Exfiltration', message: 'Large data transfer detected' }
    ]

    const pushAlert = (alert) => {
      const newAlert = { ...alert, id: Date.now(), time: new Date().toLocaleTimeString() }
      setAlerts(prev => [newAlert, ...prev].slice(0, 5))
      setTimeout(() => {
        setAlerts(prev => prev.filter(a => a.id !== newAlert.id))
      }, 10000)
    }

    let interval
    if (!connected) {
      interval = setInterval(() => {
        const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)]
        pushAlert(alert)
      }, 5000)
    }

    return () => interval && clearInterval(interval)
  }, [connected])

  useEffect(() => {
    if (!connected || !lastEvent) return
    const titles = {
      high: 'Technique Triggered',
      medium: 'Suspicious Activity',
      low: 'Anomaly Observed'
    }
    const severity = ['low', 'medium', 'high'][Math.floor(Math.random() * 3)]
    const message = `Technique ${lastEvent.techniqueId} observed. Scores R:${lastEvent.redScore} / B:${lastEvent.blueScore}`
    const alert = { severity, title: titles[severity], message }
    const newAlert = { ...alert, id: Date.now(), time: new Date().toLocaleTimeString() }
    setAlerts(prev => [newAlert, ...prev].slice(0, 5))
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== newAlert.id))
    }, 10000)
  }, [connected, lastEvent])

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'high': return 'severity-high bg-red-500 text-white'
      case 'medium': return 'severity-medium bg-yellow-500 text-black'
      case 'low': return 'severity-low bg-green-500 text-black'
      default: return 'bg-gray-500 text-white'
    }
  }

  return (
    <div className="alerts-panel fixed top-28 right-8 w-80 max-h-96 z-200">
      {alerts.map(alert => (
        <div key={alert.id} className="alert bg-cyber-darker/80 backdrop-blur-md border border-gray-700/60 border-l-4 border-l-red-500 rounded-lg p-4 mb-3 relative">
          <div className="alert-header flex justify-between items-center mb-2">
            <span className={`alert-severity ${getSeverityClass(alert.severity)} py-1 px-2 rounded text-xs font-bold`}>
              {alert.severity.toUpperCase()}
            </span>
            <span className="alert-time text-gray-400 text-xs">{alert.time}</span>
          </div>
          <div className="font-bold mb-1">{alert.title}</div>
          <div className="text-gray-300 text-sm">{alert.message}</div>
          <button 
            onClick={() => removeAlert(alert.id)}
            className="absolute top-2 right-2 text-gray-400 hover:text-white"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

export default AlertSystem