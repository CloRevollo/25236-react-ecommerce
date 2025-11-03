import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function Cart() {
    const { carrito, eliminarProducto, vaciarCarrito } = useContext(CartContext);

    return (
        <div>
            <h2>Carrito</h2>
            {carrito.length === 0 ? <p>Tu carrito está vacío</p> : (
                <>
                    {carrito.map((item, index) => (
                        <div key={index}>
                            <p>{item.title} - ${item.price}</p>
                            <button onClick={() => eliminarProducto(item.id)}>Eliminar</button>
                        </div>
                    ))}
                    <button onClick={vaciarCarrito}>Vaciar carrito</button>
                </>
            )}
        </div>
    );
}