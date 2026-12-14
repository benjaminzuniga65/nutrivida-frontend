import { Table } from 'react-bootstrap'
import FilaPlanAdmin from '../molecules/FilaPlanAdmin'

// Tabla de planes del panel (React Bootstrap: Table responsive)
export default function TablaPlanes({ planes, onEditar, onEliminar }) {
    return (
        <Table responsive striped className="tabla-planes">
            <thead>
                <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Especialidad</th>
                    <th>Modalidad</th>
                    <th>Duración</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {planes.map((plan) => (
                    <FilaPlanAdmin key={plan.id} plan={plan} onEditar={onEditar} onEliminar={onEliminar} />
                ))}
            </tbody>
        </Table>
    )
}
