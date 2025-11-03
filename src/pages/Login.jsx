import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [usuario, setUsuario] = useState('');
    const [clave, setClave] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (usuario === 'admin' && clave === '1234') {
            login({ nombre: 'admin', rol: 'admin' });
            navigate('/admin');
        } else {
            alert('Credenciales incorrectas');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input value={usuario} onChange={e => setUsuario(e.target.value)} placeholder="Usuario" />
            <input type="password" value={clave} onChange={e => setClave(e.target.value)} placeholder="Contraseña" />
            <button type="submit">Ingresar</button>
        </form>
    );
}