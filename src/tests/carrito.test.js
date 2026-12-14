import { describe, expect, it } from 'vitest'
import {
    agregarAlCarrito,
    calcularTotal,
    cambiarSesiones,
    contarSesiones,
    quitarDelCarrito,
} from '../utils/carrito'
import { formatearPrecio } from '../utils/formato'

const PLAN_PESO = { id: 'control-peso', nombre: 'Plan Control de Peso', precio: 25000, imagen: '/img/a.jpg' }
const PLAN_DEPORTE = { id: 'nutricion-deportiva', nombre: 'Plan Nutrición Deportiva', precio: 28000, imagen: '/img/b.jpg' }

describe('Carrito de compras', () => {
    it('agrega un plan nuevo con la cantidad de sesiones elegida', () => {
        // Arrange
        const carritoVacio = []

        // Act
        const carrito = agregarAlCarrito(carritoVacio, PLAN_PESO, 2)

        // Assert
        expect(carrito).toHaveLength(1)
        expect(carrito[0]).toMatchObject({ id: 'control-peso', sesiones: 2, precio: 25000 })
        expect(carritoVacio).toHaveLength(0) // no modifica el arreglo original
    })

    it('si el plan ya estaba en el carrito suma las sesiones en vez de duplicarlo', () => {
        // Arrange
        const carrito = agregarAlCarrito([], PLAN_PESO, 1)

        // Act
        const actualizado = agregarAlCarrito(carrito, PLAN_PESO, 3)

        // Assert
        expect(actualizado).toHaveLength(1)
        expect(actualizado[0].sesiones).toBe(4)
    })

    it('calcula el total y la cantidad de sesiones de varios planes', () => {
        // Arrange
        let carrito = agregarAlCarrito([], PLAN_PESO, 2) // 50.000
        carrito = agregarAlCarrito(carrito, PLAN_DEPORTE, 1) // 28.000

        // Act
        const total = calcularTotal(carrito)
        const sesiones = contarSesiones(carrito)

        // Assert
        expect(total).toBe(78000)
        expect(sesiones).toBe(3)
    })

    it('nunca deja un plan con menos de 1 sesión', () => {
        // Arrange
        const carrito = agregarAlCarrito([], PLAN_PESO, 1)

        // Act
        const resultado = cambiarSesiones(carrito, 'control-peso', 0)

        // Assert
        expect(resultado[0].sesiones).toBe(1)
    })

    it('quita un plan del carrito', () => {
        // Arrange
        let carrito = agregarAlCarrito([], PLAN_PESO, 1)
        carrito = agregarAlCarrito(carrito, PLAN_DEPORTE, 1)

        // Act
        const resultado = quitarDelCarrito(carrito, 'control-peso')

        // Assert
        expect(resultado.map((item) => item.id)).toEqual(['nutricion-deportiva'])
    })

    it('muestra los precios con el formato chileno', () => {
        // Arrange
        const valor = 25000

        // Act
        const texto = formatearPrecio(valor)

        // Assert
        expect(texto).toBe('$25.000')
    })
})
