import { Line, Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend)

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: '#cbd5e1' } },
    tooltip: { mode: 'index', intersect: false }
  },
  scales: {
    x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.1)' } },
    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.1)' } }
  }
}

const AnalyticsCharts = ({ simulationState }) => {
  const labels = Array.from({ length: 12 }, (_, i) => `T${i + 1}`)
  const lineData = {
    labels,
    datasets: [
      {
        label: 'Red Team Score',
        data: labels.map((_, i) => simulationState.redScore - (labels.length - i) * 50 + Math.random() * 40),
        borderColor: 'rgb(248, 113, 113)',
        backgroundColor: 'rgba(248, 113, 113, 0.2)'
      },
      {
        label: 'Blue Team Score',
        data: labels.map((_, i) => simulationState.blueScore - (labels.length - i) * 35 + Math.random() * 30),
        borderColor: 'rgb(96, 165, 250)',
        backgroundColor: 'rgba(96, 165, 250, 0.2)'
      }
    ]
  }

  const barData = {
    labels: ['Initial Access', 'Execution', 'Persistence', 'Privilege', 'Defense', 'Discovery', 'Lateral', 'C2', 'Exfil', 'Impact'],
    datasets: [
      {
        label: 'Attacks',
        data: [12, 19, 3, 5, 2, 3, 9, 7, 4, 6],
        backgroundColor: 'rgba(34, 197, 94, 0.4)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1
      }
    ]
  }

  const doughnutData = {
    labels: ['Success', 'Detected', 'Blocked'],
    datasets: [
      {
        data: [35, 45, 20],
        backgroundColor: ['rgba(248,113,113,0.6)', 'rgba(250,204,21,0.6)', 'rgba(34,197,94,0.6)'],
        borderColor: ['rgb(248,113,113)', 'rgb(250,204,21)', 'rgb(34,197,94)'],
        borderWidth: 1
      }
    ]
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="xl:col-span-2 h-72 bg-slate-900/70 border border-gray-700/60 rounded-lg p-3">
        <Line data={lineData} options={baseOptions} />
      </div>
      <div className="h-72 bg-slate-900/70 border border-gray-700/60 rounded-lg p-3">
        <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#cbd5e1' } } } }} />
      </div>
      <div className="xl:col-span-3 h-80 bg-slate-900/70 border border-gray-700/60 rounded-lg p-3">
        <Bar data={barData} options={baseOptions} />
      </div>
    </div>
  )
}

export default AnalyticsCharts


