import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AllProjects } from './components/AllProjects'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AllProjects />
  </StrictMode>,
)
