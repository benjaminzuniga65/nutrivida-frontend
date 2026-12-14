import PlantillaPagina from '../components/templates/PlantillaPagina'
import Boton from '../components/atoms/Boton'
import TituloSeccion from '../components/atoms/TituloSeccion'
import TextoSeccion from '../components/atoms/TextoSeccion'
import useTitulo from '../hooks/useTitulo'

// Se muestra cuando un usuario con sesión intenta entrar a una página de otro rol
// (por ejemplo, un paciente con rol USER que escribe /admin en la barra de direcciones).
export default function SinPermiso() {
    useTitulo('Acceso restringido — NutriVida')

    return (
        <PlantillaPagina>
            <section className="seccion pagina-404">
                <p className="codigo-404">403</p>
                <TituloSeccion>Acceso restringido</TituloSeccion>
                <TextoSeccion>Esta sección es solo para administradores de la clínica.</TextoSeccion>
                <Boton to="/perfil">Ir a mi perfil</Boton>
            </section>
        </PlantillaPagina>
    )
}
