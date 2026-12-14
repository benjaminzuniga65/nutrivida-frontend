import PlantillaPagina from '../components/templates/PlantillaPagina'
import Boton from '../components/atoms/Boton'
import TituloSeccion from '../components/atoms/TituloSeccion'
import TextoSeccion from '../components/atoms/TextoSeccion'
import useTitulo from '../hooks/useTitulo'

export default function NotFound() {
    useTitulo('Página no encontrada — NutriVida')

    return (
        <PlantillaPagina>
            <section className="seccion pagina-404">
                <p className="codigo-404">404</p>
                <TituloSeccion>Página no encontrada</TituloSeccion>
                <TextoSeccion>La página que buscas no existe o fue movida.</TextoSeccion>
                <Boton to="/">Volver al inicio</Boton>
            </section>
        </PlantillaPagina>
    )
}
