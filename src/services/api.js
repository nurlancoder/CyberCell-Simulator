import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const fetchMitreData = async () => {
  const { data } = await api.get('/mitre/techniques')
  return data.techniquesByTactic
}

export default api


