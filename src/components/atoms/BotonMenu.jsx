// Botón hamburguesa del menú (solo se ve en pantallas pequeñas)
export default function BotonMenu({ abierto, onClick }) {
    return (
        <button
            type="button"
            className="boton boton-menu"
            onClick={onClick}
            aria-expanded={abierto}
            aria-controls="menu-principal"
        >
            {abierto ? '✕ Cerrar menú' : '☰ Menú'}
        </button>
    )
}
