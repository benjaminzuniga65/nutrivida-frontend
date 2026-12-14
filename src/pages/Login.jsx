import PlantillaPagina from '../components/templates/PlantillaPagina'
import FormularioLogin from '../components/organisms/FormularioLogin'
import useTitulo from '../hooks/useTitulo'

export default function Login() {
    useTitulo('Iniciar sesión — NutriVida')

    return (
        <PlantillaPagina claseMain="contenedor-login" separarPie={false}>
            <FormularioLogin />
        </PlantillaPagina>
    )
}
