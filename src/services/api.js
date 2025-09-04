import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const fetchMitreData = async () => {
  const [tacticsRes, techniquesRes] = await Promise.all([
    api.get('/mitre/tactics'),
    api.get('/mitre/techniques')
  ])
  return techniquesRes.data.techniquesByTactic
}

export default api


