export default function MensajeAccion({ children, ...resto }) {
    return (
        <p className="mensaje-accion" role="status" {...resto}>
            {children}
        </p>
    )
}
