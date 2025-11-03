import { useEffect, useState } from 'react';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';

export default function AdminProductos() {
    const [productos, setProductos] = useState([]);
    const [productoEditado, setProductoEditado] = useState(null);
    const API_URL = 'https://69003563ff8d792314b902cb.mockapi.io/productos'; // Reemplazá con tu URL real

    const cargarProductos = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setProductos(data));
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    const guardarProducto = (producto) => {
        const metodo = producto.id ? 'PUT' : 'POST';
        const url = producto.id ? `${API_URL}/${producto.id}` : API_URL;

        fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        })
            .then(() => {
                cargarProductos();
                setProductoEditado(null);
            });
    };

    const eliminarProducto = (id) => {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(() => cargarProductos());
    };

    const importarDesdeFakeStore = async () => {
        try {
            const res = await fetch('https://fakestoreapi.com/products/category/jewelery');
            const productos = await res.json();

            for (const producto of productos) {
                const nuevoProducto = {
                    title: producto.title,
                    price: producto.price,
                    description: producto.description,
                    image: producto.image
                };

                await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(nuevoProducto)
                });
            }

            cargarProductos();
            alert('Productos de joyería importados correctamente.');
        } catch (error) {
            console.error('Error al importar:', error);
            alert('Hubo un error al importar los productos.');
        }
    };

    return (
        <>
            <div>
                <h2>Gestión de Productos</h2>
                <ProductForm productoEditado={productoEditado} onGuardar={guardarProducto} />
                <ProductTable productos={productos} onEditar={setProductoEditado} onEliminar={eliminarProducto} />
            </div>
            <button onClick={importarDesdeFakeStore}>Importar productos de joyería</button>
        </>
    );

}