import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav>
            <h1>MiJoyeria</h1>
            <div>
                <Link to="/">Home</Link>
                <Link to="/productos">Shop</Link>
                <Link to="/carrito">Cart</Link>
                <Link to="/login">Login</Link>
                <Link to="/admin">Admin</Link>
            </div>
        </nav>
    );
}