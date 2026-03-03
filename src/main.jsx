import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import CovidProvider from './context/CovidContext'
import router from './router'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CovidProvider>
      <RouterProvider router={router} />
    </CovidProvider>
  </StrictMode>,
)
