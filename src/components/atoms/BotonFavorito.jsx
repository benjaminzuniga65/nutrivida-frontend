export default function BotonFavorito({ activo, onClick, nombre }) {
    return (
        <button
            type="button"
            className={`boton-favorito${activo ? ' activo' : ''}`}
            onClick={onClick}
            aria-pressed={activo}
            aria-label={activo ? `Quitar ${nombre} de favoritos` : `Agregar ${nombre} a favoritos`}
        >
            {activo ? '♥' : '♡'}
        </button>
    )
}
