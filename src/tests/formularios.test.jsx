import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import BuscadorPlanes from '../components/molecules/BuscadorPlanes'
import VideoCaja from '../components/molecules/VideoCaja'
import FormularioLogin from '../components/organisms/FormularioLogin'
import FormularioRegistro from '../components/organisms/FormularioRegistro'
import GrillaPlanes from '../components/organisms/GrillaPlanes'
import { AuthProvider } from '../context/AuthContext'
import { FavoritosProvider } from '../context/FavoritosContext'
import { sugerirCorreos } from '../utils/sugerencias'

// Igual que en componentes.test.jsx: la API de autenticación se simula
vi.mock('../api/authApi', () => ({
    iniciarSesion: vi.fn(),
    registrar: vi.fn(),
    obtenerPerfil: vi.fn(() => Promise.reject(new Error('sin backend en las pruebas'))),
    cerrarSesion: vi.fn(() => Promise.resolve()),
}))

function renderizarConSesion(componente) {
    return render(
        <AuthProvider>
            <MemoryRouter>{componente}</MemoryRouter>
        </AuthProvider>,
    )
}

// Devuelve los valores del <datalist> conectado a un campo por su atributo list
function opcionesSugeridas(campo) {
    const lista = document.getElementById(campo.getAttribute('list'))
    return [...lista.querySelectorAll('option')].map((opcion) => opcion.value)
}

describe('sugerirCorreos (sugerencias del campo correo)', () => {
    it('propone el correo completo con cada dominio aceptado', () => {
        expect(sugerirCorreos('benja')).toEqual(['benja@gmail.com', 'benja@outlook.com', 'benja@duocuc.cl'])
    })

    it('filtra por lo que ya se escribió después de la @', () => {
        expect(sugerirCorreos('benja@ou')).toEqual(['benja@outlook.com'])
    })

    it('no sugiere nada si el campo está vacío, sin usuario o ya completo', () => {
        expect(sugerirCorreos('')).toEqual([])
        expect(sugerirCorreos('@gmail')).toEqual([])
        expect(sugerirCorreos('benja@gmail.com')).toEqual([])
    })
})

describe('Autocompletado y sugerencias en los formularios', () => {
    it('el login usa autocomplete de correo y de contraseña actual', () => {
        renderizarConSesion(<FormularioLogin />)

        expect(screen.getByLabelText(/correo electronico/i)).toHaveAttribute('autocomplete', 'email')
        expect(screen.getByLabelText(/^contraseña/i)).toHaveAttribute('autocomplete', 'current-password')
    })

    it('el login sugiere correos con los dominios válidos mientras se escribe', async () => {
        // Arrange
        const usuario = userEvent.setup()
        renderizarConSesion(<FormularioLogin />)
        const correo = screen.getByLabelText(/correo electronico/i)

        // Act
        await usuario.type(correo, 'benja')

        // Assert
        expect(opcionesSugeridas(correo)).toEqual(['benja@gmail.com', 'benja@outlook.com', 'benja@duocuc.cl'])
    })

    it('el registro indica a cada campo qué dato personal debe autocompletar', () => {
        renderizarConSesion(<FormularioRegistro />)

        expect(screen.getByLabelText(/^nombre/i)).toHaveAttribute('autocomplete', 'given-name')
        expect(screen.getByLabelText(/^apellido/i)).toHaveAttribute('autocomplete', 'family-name')
        expect(screen.getByLabelText(/correo electronico/i)).toHaveAttribute('autocomplete', 'email')
        expect(screen.getByLabelText(/telefono/i)).toHaveAttribute('autocomplete', 'tel')
        expect(screen.getByLabelText(/fecha de nacimiento/i)).toHaveAttribute('autocomplete', 'bday')
        expect(screen.getByLabelText(/^contraseña/i)).toHaveAttribute('autocomplete', 'new-password')
        expect(screen.getByLabelText(/confirmar contraseña/i)).toHaveAttribute('autocomplete', 'new-password')
    })

    it('el registro muestra la ayuda de la contraseña asociada al campo', () => {
        renderizarConSesion(<FormularioRegistro />)

        expect(screen.getByLabelText(/^contraseña/i)).toHaveAccessibleDescription(
            'Mínimo 8 caracteres, con una mayúscula, una minúscula y un número',
        )
    })

    it('el buscador del catálogo sugiere los nombres de los planes sin repetirlos', () => {
        render(
            <BuscadorPlanes
                valor=""
                onChange={() => {}}
                sugerencias={['Plan Control de Peso', 'Plan Deportivo', 'Plan Control de Peso']}
            />,
        )
        const buscador = screen.getByRole('combobox', { name: /buscar plan/i })

        expect(buscador).toHaveAttribute('autocomplete', 'off')
        expect(opcionesSugeridas(buscador)).toEqual(['Plan Control de Peso', 'Plan Deportivo'])
    })
})

describe('Grilla responsiva de Bootstrap', () => {
    const planes = [
        { id: 1, nombre: 'Plan Control de Peso', descripcion: 'Bajar de peso', precio: 25000, categoria: 'peso', imagen: '/img/a.png' },
        { id: 2, nombre: 'Plan Deportivo', descripcion: 'Rendimiento', precio: 30000, categoria: 'deportiva', imagen: '/img/b.png' },
    ]

    it('el catálogo usa Row/Col con 1, 2 y 3 columnas según el ancho de pantalla', () => {
        const { container } = render(
            <FavoritosProvider>
                <MemoryRouter>
                    <GrillaPlanes planes={planes} />
                </MemoryRouter>
            </FavoritosProvider>,
        )

        const fila = container.querySelector('.row')
        expect(fila).toHaveClass('row-cols-1', 'row-cols-sm-2', 'row-cols-lg-3')
        expect(fila.querySelectorAll(':scope > .col')).toHaveLength(planes.length)
    })
})

describe('VideoCaja', () => {
    it('muestra un aviso si el archivo de video no se puede cargar', () => {
        const { container } = render(<VideoCaja src="/videos/no-existe.mp4" titulo="Alimentación saludable" />)

        fireEvent.error(container.querySelector('video'))

        expect(screen.getByRole('status')).toHaveTextContent(/no está disponible/i)
        expect(container.querySelector('video')).not.toBeInTheDocument()
    })
})
