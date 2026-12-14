// Selector de cantidad de sesiones (− 1 +). Es "controlado": el valor vive en el padre.
export default function SelectorSesiones({ cantidad, onRestar, onSumar }) {
    return (
        <div className="selector-sesiones">
            <strong>Sesiones:</strong>
            <button type="button" aria-label="Restar sesión" onClick={onRestar}>
                −
            </button>
            <span data-testid="cantidad-sesiones" aria-live="polite">
                {cantidad}
            </span>
            <button type="button" aria-label="Sumar sesión" onClick={onSumar}>
                +
            </button>
        </div>
    )
}
