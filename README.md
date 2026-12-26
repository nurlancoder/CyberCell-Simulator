# CyberCell — MITRE ATT&CK Simulator

An interactive **MITRE ATT&CK** training platform that visualises the full tactics-and-techniques matrix, runs live attack simulations over WebSockets, and explains each technique with an AI assistant. Built as a blue-team / security-education playground: watch an adversary move across the kill chain in real time, inspect the techniques they use, and read how to detect and defend against each one.

> Status: early build. The MITRE data layer currently runs on a curated in-memory set of tactics and techniques; it is structured so it can be swapped for the live MITRE ATT&CK dataset or a database without touching the UI.

**Live demo:** https://cybercell-simulator.vercel.app

The demo is the client only. The simulation runs in the browser there; live Socket.IO events and the AI explainer need the server from this repository.

## Features

- **ATT&CK matrix** — all 12 enterprise tactics laid out as columns, each with its techniques; click a technique to open its details.
- **Live simulation** — an adversary walks the kill chain in real time over Socket.IO; the network graph, alert feed and scoreboard update as the attack unfolds.
- **AI technique explainer** — ask the built-in assistant to break down any technique (ID → description, attack scenario, log indicators, detection approach, mitigations). Proxied server-side so the API key never reaches the browser.
- **Analytics** — Chart.js dashboards over tactic coverage and simulation outcomes.
- **Network graph** — D3-powered view of hosts and lateral movement.
- **Teams & scoreboard** — track progress across participants.

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 19, Vite 7, React Router 7, Tailwind CSS 4 |
| Visualisation | D3 7, Chart.js 4 (`react-chartjs-2`) |
| Real-time | Socket.IO (client + server) |
| Backend | Express 5, Axios |
| UI | Headless UI, Heroicons, Lucide |
| AI | OpenAI Chat Completions (server-side proxy) |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure the server environment
cp .env.example .env   # then fill in the values below

# 3. Run client + server together
npm run dev
```

The dev script runs the Vite client (default `http://localhost:5173`) and the Express API/WebSocket server (default `http://localhost:4000`) concurrently.

### Environment variables (server)

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `PORT` | no | `4000` | API / WebSocket port |
| `CORS_ORIGIN` | no | `http://localhost:5173` | Comma-separated list of allowed origins |
| `OPENAI_API_KEY` | only for the AI explainer | — | Key for the technique-explanation endpoint |
| `OPENAI_MODEL` | no | `gpt-4o-mini` | Model used by the explainer |

The AI endpoint fails gracefully: without `OPENAI_API_KEY` the rest of the app still works, only the explainer returns a configuration error.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Client + server together (via `concurrently`) |
| `npm run dev:client` | Vite dev server only |
| `npm run dev:server` | Express/Socket.IO server only |
| `npm run build` | Production client build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

## Project structure

```
server/            Express 5 + Socket.IO API (MITRE data, AI proxy, simulation events)
src/
  components/
    dashboard/     Stats, scoreboard, analytics charts
    layout/        Header, sidebar, animated background
    mitre/         Matrix, tactic columns, technique cards
    simulation/    Controls, alert system, network graph
    modals/        Technique detail modal
    ui/            Button, Card, Modal primitives
  hooks/           useMitreData, useSimulation, useWebSocket
  pages/           Dashboard, Matrix, Simulations, Analytics, Teams
  services/        api, mitre, openai clients
  utils/           constants, helpers
```

## Disclaimer

CyberCell is an educational simulator. It models ATT&CK techniques for learning, detection practice and defensive training — it does not perform any real attacks against real systems.

## License

Released under the MIT License.
