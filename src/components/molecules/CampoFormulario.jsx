import { Form } from 'react-bootstrap'
import ListaSugerencias from '../atoms/ListaSugerencias'
import MensajeError from '../atoms/MensajeError'

// Campo de texto con etiqueta y mensaje de error (React Bootstrap: Form.Group / Form.Control).
// Sirve para text, email, password, tel, date, number y textarea (as="textarea").
//   ayuda       -> texto de apoyo bajo el campo (se oculta cuando hay error)
//   sugerencias -> lista de valores que el navegador ofrece al escribir (<datalist>)
// El resto de props (autoComplete, placeholder, required...) pasan directo al <input>.
export default function CampoFormulario({ id, name = id, label, error, ayuda, sugerencias, className = '', ...resto }) {
    const idAyuda = `${id}-ayuda`
    const idError = `${id}-error`
    const idLista = `${id}-sugerencias`
    const conSugerencias = Array.isArray(sugerencias)

    let describidoPor
    if (error) describidoPor = idError
    else if (ayuda) describidoPor = idAyuda

    return (
        <Form.Group className={`grupo-campo ${className}`.trim()} controlId={id}>
            <Form.Label className="etiqueta-campo">{label} :</Form.Label>
            <Form.Control
                name={name}
                className="campo-input"
                isInvalid={Boolean(error)}
                aria-describedby={describidoPor}
                list={conSugerencias ? idLista : undefined}
                {...resto}
            />
            {conSugerencias && <ListaSugerencias id={idLista} opciones={sugerencias} />}
            {ayuda && !error && (
                <span id={idAyuda} className="texto-ayuda">
                    {ayuda}
                </span>
            )}
            <MensajeError id={idError}>{error}</MensajeError>
        </Form.Group>
    )
}
