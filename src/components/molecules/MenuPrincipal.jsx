import EnlaceMenu from '../atoms/EnlaceMenu'

// Lista de enlaces del menú.
//   enlaces: [{ clave, tipo, to, texto, extra }]
export default function MenuPrincipal({ enlaces, abierto, onNavegar }) {
    return (
        <nav id="menu-principal" aria-label="Menú principal">
            <ul className={`menu-lista${abierto ? ' abierto' : ''}`}>
                {enlaces.map((enlace) => (
                    <li key={enlace.clave}>
                        <EnlaceMenu
                            tipo={enlace.tipo}
                            to={enlace.to}
                            onClick={() => {
                                enlace.alHacerClick?.()
                                onNavegar()
                            }}
                        >
                            {enlace.texto}
                            {enlace.extra}
                        </EnlaceMenu>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
