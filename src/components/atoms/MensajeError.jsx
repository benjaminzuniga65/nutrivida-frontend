// Mensaje de error de validación bajo un campo
export default function MensajeError({ id, children }) {
    if (!children) return null
    return (
        <span id={id} className="mensaje-error" role="alert">
            {children}
        </span>
    )
}
