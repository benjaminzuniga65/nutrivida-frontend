import Encabezado from '../organisms/Encabezado'
import PiePagina from '../organisms/PiePagina'

// Estructura común de todas las páginas: encabezado + contenido + pie.
//   claseMain  -> clase CSS del <main> ("contenido" o la de los formularios)
//   separarPie -> deja 30px entre el contenido y el pie (como en el catálogo original)
export default function PlantillaPagina({ children, claseMain = 'contenido', separarPie = true }) {
    return (
        <>
            <Encabezado />
            <main id="contenido" className={claseMain}>
                {children}
            </main>
            <PiePagina separado={separarPie} />
        </>
    )
}
