export default function BotonTema({ tema, onClick }) {
    const esOscuro = tema === 'oscuro'
    return (
        <button
            type="button"
            className="boton-tema"
            onClick={onClick}
            aria-label={esOscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
        >
            {esOscuro ? '☀ Claro' : '☾ Oscuro'}
        </button>
    )
}
