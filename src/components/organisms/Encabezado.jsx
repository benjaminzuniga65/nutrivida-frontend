import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Logo from '../atoms/Logo'
import BotonTema from '../atoms/BotonTema'
import BotonMenu from '../atoms/BotonMenu'
import MenuPrincipal from '../molecules/MenuPrincipal'
import { useAuth } from '../../context/AuthContext'
import { useCarrito } from '../../context/CarritoContext'
import { useTema } from '../../context/TemaContext'

// Encabezado con logo, título y menú de navegación (antes <header id="encabezado">).
// El menú cambia según la página, según si hay sesión iniciada y según el ROL:
// "Panel de control" solo aparece para ADMIN.
export default function Encabezado() {
    const [menuAbierto, setMenuAbierto] = useState(false)
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const { tema, alternarTema } = useTema()
    const { estaAutenticado, esAdmin, usuario, cerrarSesion } = useAuth()
    const { cantidadSesiones } = useCarrito()

    const enlaces = [{ clave: 'inicio', tipo: 'ruta', to: '/', texto: 'Inicio' }]

    // Estos tres enlaces existían solo en el menú del index.html original
    if (pathname === '/') {
        enlaces.push(
            { clave: 'nosotros', tipo: 'ancla', to: '#nosotros', texto: 'Nosotros' },
            { clave: 'especialidades', tipo: 'ancla', to: '#especialidades', texto: 'Especialidades' },
            { clave: 'video', tipo: 'ancla', to: '#video', texto: 'Video' },
        )
    }

    enlaces.push({ clave: 'catalogo', tipo: 'ruta', to: '/productos', texto: 'Catálogo' })

    if (estaAutenticado) {
        if (esAdmin) {
            enlaces.push({ clave: 'admin', tipo: 'ruta', to: '/admin', texto: 'Panel de control' })
        }
        enlaces.push({
            clave: 'perfil',
            tipo: 'ruta',
            to: '/perfil',
            texto: 'Mi perfil',
            extra: <span className="insignia-rol">{usuario?.rol}</span>,
        })
    } else {
        enlaces.push(
            { clave: 'login', tipo: 'ruta', to: '/login', texto: 'Inicio de sesión' },
            { clave: 'registro', tipo: 'ruta', to: '/registro', texto: 'Registro de sesión' },
        )
    }

    enlaces.push({
        clave: 'carrito',
        tipo: 'ruta',
        to: '/carrito',
        texto: 'Carrito',
        extra: <span className="contador-carrito" aria-label={`${cantidadSesiones} sesiones en el carrito`}>{cantidadSesiones}</span>,
    })

    if (estaAutenticado) {
        enlaces.push({
            clave: 'salir',
            tipo: 'accion',
            texto: 'Cerrar sesión',
            alHacerClick: () => {
                cerrarSesion()
                navigate('/')
            },
        })
    }

    return (
        <header id="encabezado" className="encabezado">
            <Logo />
            <BotonTema tema={tema} onClick={alternarTema} />
            <h1 className="titulo-marca">NutriVida</h1>
            <p className="subtitulo-marca">Clínica nutricional en Temuco</p>
            <BotonMenu abierto={menuAbierto} onClick={() => setMenuAbierto((actual) => !actual)} />
            <MenuPrincipal enlaces={enlaces} abierto={menuAbierto} onNavegar={() => setMenuAbierto(false)} />
        </header>
    )
}
