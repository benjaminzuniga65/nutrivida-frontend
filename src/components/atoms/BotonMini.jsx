// Botón pequeño para las acciones de la tabla del panel (Editar / Eliminar)
export default function BotonMini({ peligro = false, children, ...resto }) {
    return (
        <button type="button" className={`boton-mini${peligro ? ' peligro' : ''}`} {...resto}>
            {children}
        </button>
    )
}
