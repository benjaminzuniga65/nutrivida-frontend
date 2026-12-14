import TituloSeccion from '../atoms/TituloSeccion'
import TextoSeccion from '../atoms/TextoSeccion'
import VideoCaja from '../molecules/VideoCaja'

export default function SeccionVideo() {
    return (
        <section className="seccion" id="video">
            <TituloSeccion>Aprende sobre alimentación saludable</TituloSeccion>
            <TextoSeccion>
                Antes de tu primera sesión, este video te ayuda a entender qué esperar del acompañamiento de un
                nutricionista.
            </TextoSeccion>
            {/* El archivo va en public/videos/ (sin espacios ni tildes en el nombre para evitar problemas en la URL) */}
            <VideoCaja src="/videos/alimentacion-saludable.mp4" titulo="Alimentación saludable" />
        </section>
    )
}
