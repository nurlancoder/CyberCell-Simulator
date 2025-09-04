import { useEffect, useRef, useState, useCallback } from 'react'
import { io } from 'socket.io-client'

export const useWebSocket = () => {
  const socketRef = useRef(null)
  const [connected, setConnected] = useState(false)
  const [state, setState] = useState({ isPlaying: false, speedMultiplier: 1, redScore: 1200, blueScore: 2100 })
  const [lastEvent, setLastEvent] = useState(null)

  useEffect(() => {
    const socket = io('/', { path: '/socket.io' })
    socketRef.current = socket

    socket.on('connect', () => setConnected(true))
    socket.on('disconnect', () => setConnected(false))
    socket.on('simulation:state', payload => setState(payload))
    socket.on('simulation:event', payload => setLastEvent(payload))

    return () => {
      socket.off('simulation:state')
      socket.off('simulation:event')
      socket.disconnect()
    }
  }, [])

  const play = useCallback(() => socketRef.current?.emit('simulation:control', { action: 'play' }), [])
  const pause = useCallback(() => socketRef.current?.emit('simulation:control', { action: 'pause' }), [])
  const reset = useCallback(() => socketRef.current?.emit('simulation:control', { action: 'reset' }), [])
  const setSpeed = useCallback((speed) => socketRef.current?.emit('simulation:speed', { speed }), [])

  return { connected, state, lastEvent, play, pause, reset, setSpeed }
}

export default useWebSocket

