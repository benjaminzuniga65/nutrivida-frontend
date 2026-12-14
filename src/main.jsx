import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import AppProviders from './context/AppProviders'

// Bootstrap parcial (solo formularios, alertas y tabla) y luego el CSS original migrado
import './styles/bootstrap-parcial.scss'
import './styles/variables.css'
import './styles/base.css'
import './styles/catalogo.css'
import './styles/detalle.css'
import './styles/formularios.css'
import './styles/panel.css'
import './styles/responsive.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <AppProviders>
                <App />
            </AppProviders>
        </BrowserRouter>
    </StrictMode>,
)
