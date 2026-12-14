export default function TituloSeccion({ children, nivel = 2, className = '', ...resto }) {
    const Etiqueta = `h${nivel}`
    return (
        <Etiqueta className={`titulo-seccion ${className}`.trim()} {...resto}>
            {children}
        </Etiqueta>
    )
}
