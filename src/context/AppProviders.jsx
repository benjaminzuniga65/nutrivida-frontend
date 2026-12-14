import { AuthProvider } from './AuthContext'
import { CarritoProvider } from './CarritoContext'
import { FavoritosProvider } from './FavoritosContext'
import { PlanesProvider } from './PlanesContext'
import { TemaProvider } from './TemaContext'

// Reúne todos los proveedores de estado en un solo lugar
export default function AppProviders({ children }) {
    return (
        <TemaProvider>
            <AuthProvider>
                <PlanesProvider>
                    <FavoritosProvider>
                        <CarritoProvider>{children}</CarritoProvider>
                    </FavoritosProvider>
                </PlanesProvider>
            </AuthProvider>
        </TemaProvider>
    )
}
