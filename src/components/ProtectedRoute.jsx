import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, rol }) {
    const { usuario } = useAuth();

    if (!usuario || usuario.rol !== rol) {
        return <Navigate to="/login" />;
    }

    return children;
}