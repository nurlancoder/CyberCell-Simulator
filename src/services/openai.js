import axios from 'axios'

export const generateMitreExplanation = async (techniqueId) => {
  try {
    const res = await axios.post('/api/ai/explain', { techniqueId })
    return res.data.text
  } catch (error) {
    console.error('AI explain error:', error)
    return `Texnika ${techniqueId} barədə məlumat alınarkən xəta baş verdi.`
  }
}

export default { generateMitreExplanation }