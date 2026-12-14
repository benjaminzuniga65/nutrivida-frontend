import { useState } from 'react'
import { Form } from 'react-bootstrap'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BotonFormulario from '../atoms/BotonFormulario'
import AvisoFormulario from '../molecules/AvisoFormulario'
import CampoFormulario from '../molecules/CampoFormulario'
import { useAuth } from '../../context/AuthContext'
import useFormulario from '../../hooks/useFormulario'
import { ROLES } from '../../utils/auth'
import { sugerirCorreos } from '../../utils/sugerencias'
import { validarLogin } from '../../utils/validaciones'

// Formulario de inicio de sesión. Primero valida en el navegador (mismas reglas de la
// primera entrega) y luego envía las credenciales a POST /api/auth/login.
export default function FormularioLogin() {
    const [errorGeneral, setErrorGeneral] = useState('')
    const [enviando, setEnviando] = useState(false)
    const { iniciarSesion } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const { valores, errores, cambiar, enviar } = useFormulario({ correo: '', contrasena: '' }, validarLogin)

    const alValidar = async ({ correo, contrasena }) => {
        setEnviando(true)
        const resultado = await iniciarSesion(correo, contrasena)
        setEnviando(false)
        if (!resultado.ok) {
            setErrorGeneral(resultado.error)
            return
        }
        setErrorGeneral('')
        // Vuelve a la página que se quería ver; si no había, el ADMIN va al panel y el USER a su perfil
        const destino = resultado.usuario.rol === ROLES.ADMIN ? '/admin' : '/perfil'
        navigate(location.state?.desde ?? destino, { replace: true })
    }

    return (
        <Form id="acceso" className="formulario-login" noValidate onSubmit={enviar(alValidar)}>
            <fieldset className="ficha-login">
                <legend className="titulo-formulario">Inicio de sesión</legend>

                <AvisoFormulario variante="danger">{errorGeneral}</AvisoFormulario>

                <CampoFormulario
                    id="correo"
                    label="Correo electronico"
                    type="email"
                    placeholder="usuario@gmail.com"
                    autoComplete="email"
                    sugerencias={sugerirCorreos(valores.correo)}
                    value={valores.correo}
                    onChange={cambiar}
                    error={errores.correo}
                    required
                />

                <CampoFormulario
                    id="contrasena"
                    label="Contraseña"
                    type="password"
                    placeholder="Ingrese su contraseña"
                    autoComplete="current-password"
                    value={valores.contrasena}
                    onChange={cambiar}
                    error={errores.contrasena}
                    required
                />

                <BotonFormulario disabled={enviando}>{enviando ? 'VALIDANDO...' : 'ENVIAR'}</BotonFormulario>
            </fieldset>

            <p className="enlace-secundario">
                <Link to="/registro" className="enlace-formulario">
                    ¿No tienes cuenta? Regístrate
                </Link>
            </p>
        </Form>
    )
}
