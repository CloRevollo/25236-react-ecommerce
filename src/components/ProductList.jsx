import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

export default function ProductList() {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setProductos(data));
    }, []);

    return (
        <div className="grid">
            {productos.map(p => <ProductCard key={p.id} producto={p} />)}
        </div>
    );
}