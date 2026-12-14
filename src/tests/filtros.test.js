import { describe, expect, it } from 'vitest'
import { PLANES_INICIALES } from '../data/planes'
import { filtrarPlanes } from '../utils/filtros'

describe('Filtrado dinámico del catálogo', () => {
    it('sin filtros devuelve todos los planes', () => {
        // Arrange
        const filtros = { texto: '', categoria: 'todas', soloFavoritos: false }

        // Act
        const resultado = filtrarPlanes(PLANES_INICIALES, filtros)

        // Assert
        expect(resultado).toHaveLength(4)
    })

    it('filtra por especialidad', () => {
        // Arrange
        const filtros = { categoria: 'deportiva' }

        // Act
        const resultado = filtrarPlanes(PLANES_INICIALES, filtros)

        // Assert
        expect(resultado.map((plan) => plan.id)).toEqual(['nutricion-deportiva'])
    })

    it('busca por texto ignorando mayúsculas y tildes', () => {
        // Arrange
        const filtros = { texto: 'METABOLICAS' }

        // Act
        const resultado = filtrarPlanes(PLANES_INICIALES, filtros)

        // Assert
        expect(resultado.map((plan) => plan.id)).toEqual(['enfermedad-metabolica'])
    })

    it('muestra solo los favoritos cuando se activa ese filtro', () => {
        // Arrange
        const favoritos = ['control-peso', 'alimentacion-vegetariana']
        const filtros = { soloFavoritos: true }

        // Act
        const resultado = filtrarPlanes(PLANES_INICIALES, filtros, favoritos)

        // Assert
        expect(resultado.map((plan) => plan.id)).toEqual(['control-peso', 'alimentacion-vegetariana'])
    })

    it('devuelve una lista vacía si ningún plan coincide', () => {
        // Arrange
        const filtros = { texto: 'pizza' }

        // Act
        const resultado = filtrarPlanes(PLANES_INICIALES, filtros)

        // Assert
        expect(resultado).toEqual([])
    })
})
