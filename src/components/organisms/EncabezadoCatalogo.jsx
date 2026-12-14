import TituloSeccion from '../atoms/TituloSeccion'
import TextoSeccion from '../atoms/TextoSeccion'

export default function EncabezadoCatalogo({ children }) {
    return (
        <section className="seccion encabezado-pagina">
            <TituloSeccion>Nuestro catálogo de planes</TituloSeccion>
            <TextoSeccion>
                Elige el plan nutricional que mejor se adapta a tu objetivo. Cada plan incluye seguimiento
                personalizado con uno de nuestros cuatro nutricionistas. Selecciona un plan para ver el detalle
                completo antes de reservar tu primera sesión.
            </TextoSeccion>
            {children}
        </section>
    )
}
