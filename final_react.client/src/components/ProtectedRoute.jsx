import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, role }) {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');

    // Not logged in
    if (!token) {
        return <Navigate to="/login" />;
    }

    // Logged in but wrong role
    if (role && userRole !== role) {
        return <Navigate to="/login" />;
    }

    return children;
}

export default ProtectedRoute;