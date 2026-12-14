import { Form } from 'react-bootstrap'
import MensajeError from '../atoms/MensajeError'

// Lista desplegable con etiqueta y error (React Bootstrap: Form.Select).
// opciones: [{ valor, etiqueta }]
export default function CampoSelect({
    id,
    name = id,
    label,
    opciones,
    error,
    placeholder = '-- SELECCIONE UNA OPCION --',
    className = '',
    ...resto
}) {
    return (
        <Form.Group className={`grupo-campo ${className}`.trim()} controlId={id}>
            <Form.Label className="etiqueta-campo">{label} :</Form.Label>
            <Form.Select
                name={name}
                className="campo-input"
                isInvalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                {...resto}
            >
                <option value="">{placeholder}</option>
                {opciones.map((opcion) => (
                    <option key={opcion.valor} value={opcion.valor}>
                        {opcion.etiqueta}
                    </option>
                ))}
            </Form.Select>
            <MensajeError id={`${id}-error`}>{error}</MensajeError>
        </Form.Group>
    )
}
