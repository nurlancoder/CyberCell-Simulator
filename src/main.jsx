import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import MatrixPage from './pages/MatrixPage.jsx'
import SimulationsPage from './pages/SimulationsPage.jsx'
import AnalyticsPage from './pages/AnalyticsPage.jsx'
import TeamsPage from './pages/TeamsPage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'matrix', element: <MatrixPage /> },
      { path: 'simulations', element: <SimulationsPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
      { path: 'teams', element: <TeamsPage /> }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
