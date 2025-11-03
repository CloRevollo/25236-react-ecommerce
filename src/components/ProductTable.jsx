export default function ProductTable({ productos, onEditar, onEliminar }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Imagen</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {productos.map((p) => (
                    <tr key={p.id}>
                        <td>{p.title}</td>
                        <td>${p.price}</td>
                        <td><img src={p.image} alt={p.title} width="50" /></td>
                        <td>
                            <button onClick={() => onEditar(p)}>Editar</button>
                            <button onClick={() => onEliminar(p.id)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}