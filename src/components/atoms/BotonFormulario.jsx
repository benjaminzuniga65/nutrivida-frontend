export default function BotonFormulario({ secundario = false, type = 'submit', children, ...resto }) {
    return (
        <button type={type} className={`boton-formulario${secundario ? ' secundario' : ''}`} {...resto}>
            {children}
        </button>
    )
}
