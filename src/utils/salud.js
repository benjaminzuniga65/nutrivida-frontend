// Cálculos nutricionales simples que se muestran en "Mi perfil".

// Índice de masa corporal: peso (kg) / estatura (m)^2, con un decimal
export function calcularIMC(pesoKg, estaturaCm) {
    const peso = Number(pesoKg)
    const estatura = Number(estaturaCm) / 100
    if (!Number.isFinite(peso) || !Number.isFinite(estatura) || peso <= 0 || estatura <= 0) return null
    return Math.round((peso / (estatura * estatura)) * 10) / 10
}

// Clasificación de la OMS para adultos
export function clasificarIMC(imc) {
    if (imc === null || imc === undefined) return 'Sin datos'
    if (imc < 18.5) return 'Bajo peso'
    if (imc < 25) return 'Peso normal'
    if (imc < 30) return 'Sobrepeso'
    return 'Obesidad'
}
