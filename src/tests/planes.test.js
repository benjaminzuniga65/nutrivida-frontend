import { describe, expect, it } from 'vitest'
import { PLANES_INICIALES } from '../data/planes'
import { aPayloadPlan, buscarPlanPorId } from '../utils/planes'
import { calcularIMC, clasificarIMC } from '../utils/salud'
import { formatearFechaHora } from '../utils/formato'

const DATOS_FORMULARIO = {
    nombre: '  Plan Keto  ',
    descripcion: '  Alimentación cetogénica supervisada ',
    precio: '32000',
    categoria: 'peso',
    modalidad: 'online',
    duracion: '60',
    infoAdicional: '',
}

describe('Datos del plan que se envían a la API (panel de control)', () => {
    it('convierte precio y duración a número y quita espacios', () => {
        // Arrange
        const datos = { ...DATOS_FORMULARIO }

        // Act
        const payload = aPayloadPlan(datos)

        // Assert
        expect(payload.nombre).toBe('Plan Keto')
        expect(payload.descripcion).toBe('Alimentación cetogénica supervisada')
        expect(payload.precio).toBe(32000)
        expect(payload.duracion).toBe(60)
    })

    it('no envía id ni imagen: los asigna el backend', () => {
        // Arrange
        const datos = { ...DATOS_FORMULARIO, id: 99, imagen: '/img/otra.png' }

        // Act
        const payload = aPayloadPlan(datos)

        // Assert
        expect(payload).not.toHaveProperty('id')
        expect(payload).not.toHaveProperty('imagen')
    })

    it('si no hay información adicional envía un texto vacío', () => {
        // Arrange
        const { infoAdicional, ...sinInfo } = DATOS_FORMULARIO // eslint-disable-line no-unused-vars

        // Act
        const payload = aPayloadPlan(sinInfo)

        // Assert
        expect(payload.infoAdicional).toBe('')
    })

    it('encuentra un plan aunque el id de la URL venga como texto', () => {
        // Arrange
        const planes = [
            { id: 1, nombre: 'Uno' },
            { id: 12, nombre: 'Doce' },
        ]

        // Act
        const encontrado = buscarPlanPorId(planes, '12')
        const inexistente = buscarPlanPorId(planes, '5')

        // Assert
        expect(encontrado.nombre).toBe('Doce')
        expect(inexistente).toBeUndefined()
        expect(buscarPlanPorId(PLANES_INICIALES, 'control-peso').precio).toBe(25000)
    })
})

describe('Formato de fechas de la API', () => {
    it('muestra la fecha de la reserva como DD-MM-AAAA HH:MM', () => {
        // Arrange
        const fechaApi = '2026-11-20T10:30:00.123456'

        // Act
        const texto = formatearFechaHora(fechaApi)

        // Assert
        expect(texto).toBe('20-11-2026 10:30')
        expect(formatearFechaHora(undefined)).toBe('')
    })
})

describe('Cálculo de IMC (Mi perfil)', () => {
    it('calcula el IMC con un decimal y lo clasifica', () => {
        // Arrange
        const peso = 70
        const estatura = 170

        // Act
        const imc = calcularIMC(peso, estatura)

        // Assert
        expect(imc).toBe(24.2)
        expect(clasificarIMC(imc)).toBe('Peso normal')
        expect(clasificarIMC(31)).toBe('Obesidad')
    })

    it('devuelve null si faltan los datos', () => {
        // Arrange
        const peso = ''
        const estatura = '170'

        // Act
        const imc = calcularIMC(peso, estatura)

        // Assert
        expect(imc).toBeNull()
        expect(clasificarIMC(imc)).toBe('Sin datos')
    })
})
