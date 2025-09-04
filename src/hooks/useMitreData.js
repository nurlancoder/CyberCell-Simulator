import { useState, useEffect } from 'react'
import { fetchMitreData } from '../services/api'

export const useMitreData = () => {
  const [techniques, setTechniques] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true)
        const data = await fetchMitreData()
        setTechniques(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  return { techniques, isLoading, error }
}