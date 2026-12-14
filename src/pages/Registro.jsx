import PlantillaPagina from '../components/templates/PlantillaPagina'
import FormularioRegistro from '../components/organisms/FormularioRegistro'
import useTitulo from '../hooks/useTitulo'

export default function Registro() {
    useTitulo('Registro de usuario - NutriVida')

    return (
        <PlantillaPagina claseMain="contenedor-registro" separarPie={false}>
            <FormularioRegistro />
        </PlantillaPagina>
    )
}
