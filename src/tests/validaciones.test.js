import { describe, expect, it } from 'vitest'
import {
    MENSAJES,
    calcularEdad,
    validarContrasena,
    validarCorreo,
    validarEstatura,
    validarFechaNacimiento,
    validarPeso,
    validarPlan,
    validarRegistro,
} from '../utils/validaciones'

// Fecha fija para que las pruebas de edad no dependan del día en que se ejecutan
const HOY = new Date(2026, 9, 25) // 25 de octubre de 2026

const REGISTRO_VALIDO = {
    nombre: 'Camila',
    apellido: 'Rojas Soto',
    correo: 'camila@gmail.com',
    fono: '+56912345678',
    fenac: '1998-03-10',
    especialidad: 'peso',
    modalidad: 'online',
    peso: '65',
    estatura: '165',
    objetivo: 'bajar',
    alergias: '',
    contrasena: 'Segura123',
    confirmar: 'Segura123',
}

describe('Validaciones de correo y contraseña (primera entrega)', () => {
    it('acepta correos gmail, outlook y duocuc, y rechaza otros dominios', () => {
        // Arrange
        const validos = ['ana@gmail.com', 'ana@outlook.cl', 'ana@duocuc.cl']
        const invalidos = ['ana@yahoo.com', 'ana@gmail', 'anagmail.com']

        // Act
        const erroresValidos = validos.map(validarCorreo)
        const erroresInvalidos = invalidos.map(validarCorreo)

        // Assert
        expect(erroresValidos).toEqual(['', '', ''])
        expect(erroresInvalidos.every((mensaje) => mensaje === MENSAJES.correo)).toBe(true)
    })

    it('exige contraseña de 8+ caracteres con mayúscula, minúscula y número', () => {
        // Arrange
        const sinMayuscula = 'segura123'
        const sinNumero = 'SeguraSegura'
        const muyCorta = 'Seg1'
        const correcta = 'Segura123'

        // Act
        const resultados = [sinMayuscula, sinNumero, muyCorta, correcta].map(validarContrasena)

        // Assert
        expect(resultados).toEqual([MENSAJES.contrasena, MENSAJES.contrasena, MENSAJES.contrasena, ''])
    })
})

describe('Validación de fecha de nacimiento', () => {
    it('calcula la edad exacta considerando día y mes', () => {
        // Arrange
        const cumpleManana = '2000-10-26'
        const cumpleHoy = '2000-10-25'

        // Act
        const edadAntes = calcularEdad(cumpleManana, HOY)
        const edadHoy = calcularEdad(cumpleHoy, HOY)

        // Assert
        expect(edadAntes).toBe(25)
        expect(edadHoy).toBe(26)
    })

    it('rechaza a los menores de 18 años y acepta a quien cumple 18 hoy', () => {
        // Arrange
        const cumple18Manana = '2008-10-26'
        const cumple18Hoy = '2008-10-25'

        // Act
        const errorMenor = validarFechaNacimiento(cumple18Manana, HOY)
        const errorMayor = validarFechaNacimiento(cumple18Hoy, HOY)

        // Assert
        expect(errorMenor).toBe(MENSAJES.edad)
        expect(errorMayor).toBe('')
    })
})

describe('Campos de contexto de la clínica', () => {
    it('valida que el peso esté entre 30 y 300 kg', () => {
        // Arrange
        const valores = ['', '10', '70', '301']

        // Act
        const errores = valores.map(validarPeso)

        // Assert
        expect(errores[0]).not.toBe('')
        expect(errores[1]).not.toBe('')
        expect(errores[2]).toBe('')
        expect(errores[3]).not.toBe('')
    })

    it('valida que la estatura esté entre 100 y 250 cm', () => {
        // Arrange
        const valores = ['99', '170', '251']

        // Act
        const errores = valores.map(validarEstatura)

        // Assert
        expect(errores.map((e) => e === '')).toEqual([false, true, false])
    })

    it('el registro completo y correcto no devuelve errores', () => {
        // Arrange
        const datos = { ...REGISTRO_VALIDO }

        // Act
        const errores = validarRegistro(datos, HOY)

        // Assert
        expect(errores).toEqual({})
    })

    it('el registro informa los campos de contexto faltantes (peso, estatura, objetivo)', () => {
        // Arrange
        const datos = { ...REGISTRO_VALIDO, peso: '', estatura: '', objetivo: '' }

        // Act
        const errores = validarRegistro(datos, HOY)

        // Assert
        expect(Object.keys(errores).sort()).toEqual(['estatura', 'objetivo', 'peso'])
    })

    it('el registro detecta contraseñas que no coinciden', () => {
        // Arrange
        const datos = { ...REGISTRO_VALIDO, confirmar: 'Otra12345' }

        // Act
        const errores = validarRegistro(datos, HOY)

        // Assert
        expect(errores.confirmar).toBe(MENSAJES.confirmar)
    })
})

describe('Validación del formulario de planes (panel de control)', () => {
    it('rechaza un plan sin especialidad, con precio bajo y duración fuera de rango', () => {
        // Arrange
        const plan = {
            nombre: 'Plan Keto',
            descripcion: 'Plan de alimentación cetogénica supervisada',
            precio: '500',
            categoria: '',
            modalidad: 'online',
            duracion: '5',
            infoAdicional: '',
        }

        // Act
        const errores = validarPlan(plan)

        // Assert
        expect(Object.keys(errores).sort()).toEqual(['categoria', 'duracion', 'precio'])
    })
})
