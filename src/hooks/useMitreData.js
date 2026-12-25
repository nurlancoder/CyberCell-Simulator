import { useState, useEffect } from 'react'
import { fetchMitreData } from '../services/api'
import { fetchMitreData as fetchStaticMitreData } from '../services/mitre'

const isValidMatrix = (data) =>
  data && typeof data === 'object' && Object.keys(data).length > 0

export const useMitreData = () => {
  const [techniques, setTechniques] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true)
        const data = await fetchMitreData()
        // Fall back to the bundled MITRE map when the API is unreachable
        // (e.g. a standalone frontend-only deployment with no backend).
        setTechniques(isValidMatrix(data) ? data : await fetchStaticMitreData())
      } catch (err) {
        setError(err.message)
        setTechniques(await fetchStaticMitreData())
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  return { techniques, isLoading, error }
}