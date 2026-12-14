export default function TextoSeccion({ children, className = '', ...resto }) {
    return (
        <p className={`texto-seccion ${className}`.trim()} {...resto}>
            {children}
        </p>
    )
}
