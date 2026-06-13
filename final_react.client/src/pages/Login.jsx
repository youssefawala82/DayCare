import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/Api';

function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        if (!form.email || !form.password) {
            setError('All fields are required.');
            return false;
        }
        if (!form.email.includes('@')) {
            setError('Please enter a valid email.');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!validate()) return;

        setLoading(true);
        try {
            const res = await api.post('/auth/login', form);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.role);
            localStorage.setItem('userId', res.data.id);
            localStorage.setItem('name', res.data.fullName);

            if (res.data.role === 'Admin') navigate('/admin-dashboard');
            else navigate('/parent-dashboard');
        } catch {
            setError('Invalid email or password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-icon">
                    <i className="bi bi-lock"></i>
                </div>
                <h2 className="auth-title">Welcome Back</h2>
                <p className="auth-subtitle">Sign in to your Daycare account</p>

                {error && (
                    <div className="alert alert-danger alert-custom mb-4">
                        <i className="bi bi-exclamation-circle me-2"></i>{error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label-custom">
                            <i className="bi bi-envelope me-1"></i>Email Address
                        </label>
                        <input
                            type="email"
                            className="form-control form-control-custom"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label-custom">
                            <i className="bi bi-key me-1"></i>Password
                        </label>
                        <input
                            type="password"
                            className="form-control form-control-custom"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary-custom w-100 py-2"
                        disabled={loading}
                    >
                        {loading
                            ? <><span className="spinner-border spinner-border-sm me-2" />Signing in...</>
                            : <><i className="bi bi-box-arrow-in-right me-2"></i>Sign In</>
                        }
                    </button>
                </form>

                <hr className="my-4" />
                <p className="text-center mb-0" style={{ color: '#78909c', fontSize: '0.9rem' }}>
                    Don't have an account?{' '}
                    <Link to="/register" style={{ color: '#1a73e8', fontWeight: 600, textDecoration: 'none' }}>
                        Register here
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;