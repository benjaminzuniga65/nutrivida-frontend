export default function ChipFiltro({ activo, onClick, children }) {
    return (
        <button type="button" className={`chip-filtro${activo ? ' activo' : ''}`} onClick={onClick} aria-pressed={activo}>
            {children}
        </button>
    )
}
