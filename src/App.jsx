import { Route, Routes } from 'react-router-dom'
import RutaProtegida from './routes/RutaProtegida'
import Admin from './pages/Admin'
import Carrito from './pages/Carrito'
import Index from './pages/Index'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Perfil from './pages/Perfil'
import Producto from './pages/Producto'
import Productos from './pages/Productos'
import Registro from './pages/Registro'
import SinPermiso from './pages/SinPermiso'
import { ROLES } from './utils/auth'

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/carrito" element={<Carrito />} />
            {/* Solo ADMIN */}
            <Route
                path="/admin"
                element={
                    <RutaProtegida rol={ROLES.ADMIN}>
                        <Admin />
                    </RutaProtegida>
                }
            />
            {/* Cualquier usuario con sesión (USER o ADMIN) */}
            <Route
                path="/perfil"
                element={
                    <RutaProtegida>
                        <Perfil />
                    </RutaProtegida>
                }
            />
            <Route path="/sin-permiso" element={<SinPermiso />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}
