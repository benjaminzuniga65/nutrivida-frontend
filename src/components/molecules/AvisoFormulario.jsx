import { Alert } from 'react-bootstrap'

// Aviso de éxito o error sobre un formulario (React Bootstrap: Alert)
export default function AvisoFormulario({ variante = 'danger', children }) {
    if (!children) return null
    return (
        <Alert variant={variante} className="aviso-formulario" role="alert">
            {children}
        </Alert>
    )
}
