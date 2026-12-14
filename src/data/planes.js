// Listas de opciones y datos de referencia del catálogo.
// Desde la tercera entrega el catálogo REAL se lee desde la API (MySQL):
// PLANES_INICIALES queda solo como datos de ejemplo para las pruebas unitarias
// (son los mismos planes que carga database/nutrivida.sql en el backend).
// "categoria" usa los mismos valores que el campo "Especialidad de interés"
// del registro. "modalidad" y "duracion" son datos de contexto de cada plan.

export const IMAGEN_GENERICA = '/img/plan-generico.svg'

export const CATEGORIAS = [
    { valor: 'peso', etiqueta: 'Control de peso' },
    { valor: 'metabolica', etiqueta: 'Enfermedades metabólicas' },
    { valor: 'deportiva', etiqueta: 'Nutrición deportiva' },
    { valor: 'vegetariana', etiqueta: 'Vegetariana / vegana' },
]

export const MODALIDADES = [
    { valor: 'presencial', etiqueta: 'Presencial' },
    { valor: 'online', etiqueta: 'Online' },
    { valor: 'ambas', etiqueta: 'Presencial u online' },
]

export const OBJETIVOS = [
    { valor: 'bajar', etiqueta: 'Bajar de peso' },
    { valor: 'subir', etiqueta: 'Subir de peso / masa muscular' },
    { valor: 'controlar', etiqueta: 'Controlar una enfermedad' },
    { valor: 'rendimiento', etiqueta: 'Mejorar mi rendimiento deportivo' },
    { valor: 'habitos', etiqueta: 'Mejorar mis hábitos alimentarios' },
]

export const PLANES_INICIALES = [
    {
        id: 'control-peso',
        nombre: 'Plan Control de Peso',
        descripcion: 'Seguimiento progresivo con medición periódica y ajuste de dieta cada sesión.',
        precio: 25000,
        imagen: '/img/control_de_peso.png',
        infoAdicional:
            'Incluye control de peso y perímetros, plan alimentario personalizado en formato digital y contacto directo con tu nutricionista entre sesiones para resolver dudas.',
        categoria: 'peso',
        modalidad: 'ambas',
        duracion: 45,
    },
    {
        id: 'enfermedad-metabolica',
        nombre: 'Plan Enfermedades Metabólicas',
        descripcion: 'Acompañamiento coordinado con tu médico tratante para diabetes, hipertensión y similares.',
        precio: 30000,
        imagen: '/img/enfermedad_metabolica.png',
        infoAdicional:
            'Trabajamos en conjunto con el médico tratante, revisando exámenes y ajustando el plan alimentario a cada tratamiento. Incluye informe de avance mensual.',
        categoria: 'metabolica',
        modalidad: 'ambas',
        duracion: 45,
    },
    {
        id: 'nutricion-deportiva',
        nombre: 'Plan Nutrición Deportiva',
        descripcion: 'Energía y recuperación para tus entrenamientos, adaptado a tu disciplina.',
        precio: 28000,
        imagen: '/img/nutricion_deportiva.png',
        infoAdicional:
            'Incluye plan de carga de energía según tu carga de entrenamiento, recomendaciones de hidratación y ajuste según etapa de competencia.',
        categoria: 'deportiva',
        modalidad: 'ambas',
        duracion: 45,
    },
    {
        id: 'alimentacion-vegetariana',
        nombre: 'Plan Vegetariano y Vegano',
        descripcion: 'Planes completos sin productos de origen animal, cuidando cada nutriente esencial.',
        precio: 26000,
        imagen: '/img/alimentacion_vegetariana.png',
        infoAdicional:
            'Incluye control de nutrientes críticos (vitamina B12, hierro, proteína) y recetario base con opciones 100% vegetales.',
        categoria: 'vegetariana',
        modalidad: 'ambas',
        duracion: 45,
    },
]

// Estados de una reserva (enum EstadoReserva del backend)
export const ESTADOS_RESERVA = [
    { valor: 'CONFIRMADA', etiqueta: 'Confirmada' },
    { valor: 'ATENDIDA', etiqueta: 'Atendida' },
    { valor: 'ANULADA', etiqueta: 'Anulada' },
]

export const MEDIOS_PAGO = [
    { valor: 'debito', etiqueta: 'Tarjeta de débito' },
    { valor: 'credito', etiqueta: 'Tarjeta de crédito' },
    { valor: 'transferencia', etiqueta: 'Transferencia bancaria' },
]

export function etiquetaDe(lista, valor) {
    return lista.find((item) => item.valor === valor)?.etiqueta ?? valor
}
