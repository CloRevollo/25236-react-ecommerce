import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
    const [carrito, setCarrito] = useState([]);

    const agregarProducto = (producto) => setCarrito([...carrito, producto]);
    const eliminarProducto = (id) => setCarrito(carrito.filter(p => p.id !== id));
    const actualizarCantidad = (id, cantidad) =>
        setCarrito(carrito.map(p => p.id === id ? { ...p, cantidad } : p));
    const vaciarCarrito = () => setCarrito([]);

    return (
        <CartContext.Provider value={{ carrito, agregarProducto, eliminarProducto, actualizarCantidad, vaciarCarrito }}>
            {children}
        </CartContext.Provider>
    );
}