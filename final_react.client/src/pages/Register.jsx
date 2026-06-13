import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/Api';

function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        if (!form.fullName || !form.email || !form.password || !form.confirmPassword) {
            setError('All fields are required.');
            return false;
        }
        if (!form.email.includes('@')) {
            setError('Please enter a valid email.');
            return false;
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return false;
        }
        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match.');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        if (!validate()) return;

        setLoading(true);
        try {
            await api.post('/auth/register', {
                fullName: form.fullName,
                email: form.email,
                password: form.password
            });
            setSuccess('Account created successfully! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data || 'Registration failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-icon">
                    <i className="bi bi-person-plus"></i>
                </div>
                <h2 className="auth-title">Create Account</h2>
                <p className="auth-subtitle">Join Daycare Center as a Parent</p>

                {error && (
                    <div className="alert alert-danger alert-custom mb-4">
                        <i className="bi bi-exclamation-circle me-2"></i>{error}
                    </div>
                )}
                {success && (
                    <div className="alert alert-success alert-custom mb-4">
                        <i className="bi bi-check-circle me-2"></i>{success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label-custom">
                            <i className="bi bi-person me-1"></i>Full Name
                        </label>
                        <input
                            type="text"
                            className="form-control form-control-custom"
                            name="fullName"
                            value={form.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                        />
                    </div>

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

                    <div className="mb-3">
                        <label className="form-label-custom">
                            <i className="bi bi-key me-1"></i>Password
                        </label>
                        <input
                            type="password"
                            className="form-control form-control-custom"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Minimum 6 characters"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label-custom">
                            <i className="bi bi-key-fill me-1"></i>Confirm Password
                        </label>
                        <input
                            type="password"
                            className="form-control form-control-custom"
                            name="confirmPassword"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            placeholder="Repeat your password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary-custom w-100 py-2"
                        disabled={loading}
                    >
                        {loading
                            ? <><span className="spinner-border spinner-border-sm me-2" />Creating account...</>
                            : <><i className="bi bi-person-check me-2"></i>Create Account</>
                        }
                    </button>
                </form>

                <hr className="my-4" />
                <p className="text-center mb-0" style={{ color: '#78909c', fontSize: '0.9rem' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: '#1a73e8', fontWeight: 600, textDecoration: 'none' }}>
                        Sign in here
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;