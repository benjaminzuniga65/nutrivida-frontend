import TituloSeccion from '../atoms/TituloSeccion'
import TextoSeccion from '../atoms/TextoSeccion'
import DatoPerfil from '../molecules/DatoPerfil'
import { CATEGORIAS, OBJETIVOS, etiquetaDe } from '../../data/planes'
import { calcularIMC, clasificarIMC } from '../../utils/salud'
import { calcularEdad } from '../../utils/validaciones'

const MODALIDAD = { presencial: 'Presencial', online: 'Online' }

// Datos del usuario con sesión iniciada
export default function DatosPerfil({ usuario }) {
    const imc = calcularIMC(usuario.peso, usuario.estatura)
    const edad = calcularEdad(usuario.fenac)
    const iniciales = `${usuario.nombre?.[0] ?? ''}${usuario.apellido?.[0] ?? ''}`.toUpperCase()

    return (
        <section className="seccion" id="perfil">
            <div className="perfil-cabecera">
                <div className="perfil-avatar" aria-hidden="true">
                    {iniciales}
                </div>
                <div>
                    <TituloSeccion>
                        {usuario.nombre} {usuario.apellido}
                    </TituloSeccion>
                    <TextoSeccion>{usuario.correo}</TextoSeccion>
                </div>
            </div>

            <dl className="perfil-datos">
                <DatoPerfil etiqueta="Rol" valor={usuario.rol === 'ADMIN' ? 'Administrador (ADMIN)' : 'Paciente (USER)'} />
                <DatoPerfil etiqueta="Teléfono" valor={usuario.fono} />
                <DatoPerfil etiqueta="Fecha de nacimiento" valor={usuario.fenac} />
                <DatoPerfil etiqueta="Edad" valor={edad !== null ? `${edad} años` : ''} />
                <DatoPerfil etiqueta="Especialidad de interés" valor={etiquetaDe(CATEGORIAS, usuario.especialidad)} />
                <DatoPerfil etiqueta="Modalidad preferida" valor={MODALIDAD[usuario.modalidad]} />
                <DatoPerfil etiqueta="Objetivo nutricional" valor={etiquetaDe(OBJETIVOS, usuario.objetivo)} />
                <DatoPerfil etiqueta="Peso actual" valor={usuario.peso ? `${usuario.peso} kg` : ''} />
                <DatoPerfil etiqueta="Estatura" valor={usuario.estatura ? `${usuario.estatura} cm` : ''} />
                <DatoPerfil etiqueta="IMC" valor={imc !== null ? `${imc} (${clasificarIMC(imc)})` : ''} />
                <DatoPerfil etiqueta="Alergias o restricciones" valor={usuario.alergias} />
            </dl>
        </section>
    )
}
