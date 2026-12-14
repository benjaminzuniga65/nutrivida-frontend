import { Form } from 'react-bootstrap'
import MensajeError from '../atoms/MensajeError'

// Grupo de opciones tipo radio (React Bootstrap: Form.Check).
// opciones: [{ valor, etiqueta }]
export default function GrupoRadio({ name, label, opciones, valor, onChange, error, className = '' }) {
    return (
        <div className={`grupo-campo ${className}`.trim()} role="radiogroup" aria-label={label}>
            <span className="etiqueta-campo">{label} :</span>
            <div className={`grupo-radio${error ? ' is-invalid' : ''}`}>
                {opciones.map((opcion) => (
                    <Form.Check
                        key={opcion.valor}
                        inline
                        type="radio"
                        name={name}
                        id={`${name}-${opcion.valor}`}
                        value={opcion.valor}
                        label={opcion.etiqueta}
                        checked={valor === opcion.valor}
                        onChange={onChange}
                    />
                ))}
            </div>
            <MensajeError>{error}</MensajeError>
        </div>
    )
}
