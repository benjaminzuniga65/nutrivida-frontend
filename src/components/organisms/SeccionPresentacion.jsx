import TituloSeccion from '../atoms/TituloSeccion'
import TextoSeccion from '../atoms/TextoSeccion'
import DatoClinica from '../molecules/DatoClinica'
import { DATOS_CLINICA } from '../../data/inicio'

export default function SeccionPresentacion() {
    return (
        <section className="seccion" id="presentacion">
            <TituloSeccion>Bienvenido a NutriVida</TituloSeccion>
            <TextoSeccion>
                Somos una clínica de nutrición y dietética fundada en 2016 en Temuco, Región de La Araucanía.
                Ayudamos a nuestros pacientes a controlar su peso, cuidar enfermedades metabólicas, mejorar su
                rendimiento deportivo o adaptar una alimentación vegetariana o vegana, con seguimiento en cada
                sesión.
            </TextoSeccion>
            <div className="dato-clinica">
                {DATOS_CLINICA.map((dato) => (
                    <DatoClinica key={dato.etiqueta} valor={dato.valor} etiqueta={dato.etiqueta} />
                ))}
            </div>
        </section>
    )
}
