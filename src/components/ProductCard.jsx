import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function ProductCard({ producto }) {
    const { agregarProducto } = useContext(CartContext);

    return (
        <div>
            <img src={producto.image} alt={producto.title} />
            <h3>{producto.title}</h3>
            <p>${producto.price}</p>
            <button onClick={() => agregarProducto(producto)}>Agregar al carrito</button>
        </div>
    );
}