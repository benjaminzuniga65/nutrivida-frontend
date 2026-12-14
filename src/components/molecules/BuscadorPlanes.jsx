import { Form } from 'react-bootstrap'
import ListaSugerencias from '../atoms/ListaSugerencias'

const ID_SUGERENCIAS = 'sugerencias-planes'

// Buscador del catálogo. Mientras se escribe, el navegador sugiere los nombres
// de los planes (sugerencias = nombres que llegan desde GET /api/planes).
export default function BuscadorPlanes({ valor, onChange, sugerencias = [] }) {
    return (
        <>
            <Form.Control
                type="search"
                name="busqueda"
                className="campo-input campo-busqueda"
                placeholder="Buscar plan por nombre o descripción"
                aria-label="Buscar plan"
                autoComplete="off"
                list={ID_SUGERENCIAS}
                value={valor}
                onChange={(evento) => onChange(evento.target.value)}
            />
            <ListaSugerencias id={ID_SUGERENCIAS} opciones={sugerencias} />
        </>
    )
}
