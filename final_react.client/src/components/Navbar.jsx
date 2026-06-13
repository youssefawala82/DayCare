import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const name = localStorage.getItem('name');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('userId');
        localStorage.removeItem('name');
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-custom">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <i className="bi bi-stars me-2"></i>Daycare Center
                </Link>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center gap-1">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                <i className="bi bi-house me-1"></i>Home
                            </Link>
                        </li>

                        {!token && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">
                                        <i className="bi bi-box-arrow-in-right me-1"></i>Login
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/register">
                                        <i className="bi bi-person-plus me-1"></i>Register
                                    </Link>
                                </li>
                            </>
                        )}

                        {token && role === 'Parent' && (
                            <li className="nav-item">
                                <Link className="nav-link" to="/parent-dashboard">
                                    <i className="bi bi-grid me-1"></i>My Dashboard
                                </Link>
                            </li>
                        )}

                        {token && role === 'Admin' && (
                            <li className="nav-item">
                                <Link className="nav-link" to="/admin-dashboard">
                                    <i className="bi bi-speedometer2 me-1"></i>Admin Dashboard
                                </Link>
                            </li>
                        )}

                        {token && (
                            <>
                                <li className="nav-item">
                                    <span className="nav-link user-name">
                                        <i className="bi bi-person-circle me-1"></i>{name}
                                    </span>
                                </li>
                                <li className="nav-item">
                                    <button className="btn btn-logout ms-2" onClick={handleLogout}>
                                        <i className="bi bi-box-arrow-right me-1"></i>Logout
                                    </button>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;