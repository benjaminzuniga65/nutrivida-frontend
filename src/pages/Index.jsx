import PlantillaPagina from '../components/templates/PlantillaPagina'
import SeccionPresentacion from '../components/organisms/SeccionPresentacion'
import SeccionNosotros from '../components/organisms/SeccionNosotros'
import SeccionEspecialidades from '../components/organisms/SeccionEspecialidades'
import SeccionVideo from '../components/organisms/SeccionVideo'
import useTitulo from '../hooks/useTitulo'

export default function Index() {
    useTitulo('NutriVida — Clínica Nutricional en Temuco')

    return (
        <PlantillaPagina separarPie={false}>
            <SeccionPresentacion />
            <SeccionNosotros />
            <SeccionEspecialidades />
            <SeccionVideo />
        </PlantillaPagina>
    )
}
