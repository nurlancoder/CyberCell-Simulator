import express from 'express'
import http from 'http'
import cors from 'cors'
import dotenv from 'dotenv'
import { Server as SocketIOServer } from 'socket.io'
import axios from 'axios'

dotenv.config()

const app = express()
const server = http.createServer(app)
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') ?? ['http://localhost:5173'],
    methods: ['GET', 'POST']
  }
})

const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// --- In-memory mock data (replace with DB later) ---
const tactics = [
  'Initial Access', 'Execution', 'Persistence', 'Privilege Escalation', 'Defense Evasion',
  'Credential Access', 'Discovery', 'Lateral Movement', 'Collection', 'Command and Control',
  'Exfiltration', 'Impact'
]

const techniquesByTactic = {
  'Initial Access': ['T1566.001', 'T1190', 'T1133', 'T1078'],
  'Execution': ['T1059.001', 'T1203', 'T1053', 'T1047'],
  'Persistence': ['T1547.001', 'T1136', 'T1543', 'T1505'],
  'Privilege Escalation': ['T1548.002', 'T1055', 'T1134', 'T1068'],
  'Defense Evasion': ['T1562.001', 'T1070', 'T1027', 'T1036'],
  'Credential Access': ['T1110', 'T1555', 'T1003', 'T1558'],
  'Discovery': ['T1083', 'T1018', 'T1057', 'T1082'],
  'Lateral Movement': ['T1021.001', 'T1550', 'T1563', 'T1080'],
  'Collection': ['T1560', 'T1005', 'T1113', 'T1039'],
  'Command and Control': ['T1071.001', 'T1573', 'T1095', 'T1105'],
  'Exfiltration': ['T1041', 'T1020', 'T1048', 'T1567'],
  'Impact': ['T1486', 'T1490', 'T1485', 'T1529']
}

// --- REST: MITRE data ---
app.get('/api/mitre/tactics', (req, res) => {
  res.json({ tactics })
})

app.get('/api/mitre/techniques', (req, res) => {
  res.json({ techniquesByTactic })
})

// --- REST: AI explanation (proxy to OpenAI) ---
app.post('/api/ai/explain', async (req, res) => {
  const { techniqueId } = req.body || {}
  if (!techniqueId) {
    return res.status(400).json({ error: 'techniqueId is required' })
  }

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'OPENAI_API_KEY is not configured on server' })
  }

  try {
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Sən siber təhlükəsizlik üzrə mütəxəssissən və MITRE ATT&CK texnikalarını praktiki şəkildə izah edirsən.'
        },
        {
          role: 'user',
          content: `MITRE ATT&CK texnikası ${techniqueId} barədə: qısa təsvir, hücum ssenarisi, log göstəriciləri, aşkaretmə yanaşması və müdafiə tədbirlərini maddələrlə yaz.`
        }
      ],
      temperature: 0.4,
      max_tokens: 450
    }, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    })

    const text = response.data?.choices?.[0]?.message?.content ?? 'Açıqlama tapılmadı.'
    res.json({ text })
  } catch (err) {
    console.error('OpenAI error:', err?.response?.data || err.message)
    res.status(500).json({ error: 'AI explanation failed' })
  }
})

// --- WebSocket: real-time simulation ---
let simulationInterval = null
let isPlaying = false
let speedMultiplier = 1
let redScore = 1200
let blueScore = 2100

function startSimulationLoop() {
  if (simulationInterval) clearInterval(simulationInterval)
  const baseMs = 3000
  simulationInterval = setInterval(() => {
    if (!isPlaying) return
    const allTechniques = Object.values(techniquesByTactic).flat()
    const techniqueId = allTechniques[Math.floor(Math.random() * allTechniques.length)]

    redScore += Math.floor(Math.random() * 50)
    blueScore += Math.floor(Math.random() * 75)

    io.emit('simulation:event', {
      techniqueId,
      redScore,
      blueScore,
      occurredAt: new Date().toISOString()
    })
  }, Math.max(250, baseMs / speedMultiplier))
}

io.on('connection', socket => {
  socket.emit('simulation:state', { isPlaying, speedMultiplier, redScore, blueScore })

  socket.on('simulation:control', ({ action }) => {
    if (action === 'play') isPlaying = true
    if (action === 'pause') isPlaying = false
    if (action === 'reset') {
      isPlaying = false
      redScore = 1200
      blueScore = 2100
    }
    io.emit('simulation:state', { isPlaying, speedMultiplier, redScore, blueScore })
  })

  socket.on('simulation:speed', ({ speed }) => {
    const allowed = [0.5, 1, 2, 4]
    if (allowed.includes(speed)) {
      speedMultiplier = speed
      startSimulationLoop()
      io.emit('simulation:state', { isPlaying, speedMultiplier, redScore, blueScore })
    }
  })
})

startSimulationLoop()

server.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`)
})


