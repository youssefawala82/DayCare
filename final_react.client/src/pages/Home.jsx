import { useEffect, useState } from 'react';
import api from '../services/Api';

function Home() {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/announcements')
            .then(res => setAnnouncements(Array.isArray(res.data) ? res.data : []))
            .catch(() => setError('Failed to load announcements.'))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <div className="hero-section">
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>
                    <i className="bi bi-stars"></i>
                </div>
                <h1>Welcome to Daycare Center</h1>
                <p>A safe, nurturing, and fun environment for your little ones. We care for every child like our own.</p>
                <div className="mt-4 d-flex gap-3 justify-content-center flex-wrap">
                    <a href="/register" className="btn btn-light btn-lg px-4 rounded-pill fw-semibold">
                        <i className="bi bi-person-plus me-2"></i>Join as Parent
                    </a>
                    <a href="/login" className="btn btn-outline-light btn-lg px-4 rounded-pill fw-semibold">
                        <i className="bi bi-box-arrow-in-right me-2"></i>Login
                    </a>
                </div>
            </div>

            {/* Features */}
            <div className="row mb-5">
                <div className="col-12 mb-4">
                    <h2 className="section-title">
                        <i className="bi bi-grid-3x3-gap text-primary"></i>What We Offer
                    </h2>
                </div>
                {[
                    { icon: 'bi-shield-check', color: '#1a73e8', title: 'Safe Environment', text: 'Your child\'s safety is our top priority with trained staff.' },
                    { icon: 'bi-book', color: '#2e7d32', title: 'Learning Activities', text: 'Educational and fun activities tailored for each age group.' },
                    { icon: 'bi-heart', color: '#e53935', title: 'Caring Staff', text: 'Our team is dedicated to the wellbeing of every child.' },
                    { icon: 'bi-calendar-check', color: '#f57c00', title: 'Daily Reports', text: 'Stay updated with daily activity reports for your child.' },
                ].map((f, i) => (
                    <div key={i} className="col-md-3 col-sm-6 mb-4">
                        <div className="card-custom p-4 text-center h-100 bg-white">
                            <div style={{
                                width: '64px', height: '64px', borderRadius: '16px',
                                background: f.color, display: 'flex', alignItems: 'center',
                                justifyContent: 'center', margin: '0 auto 16px', fontSize: '1.8rem', color: 'white'
                            }}>
                                <i className={`bi ${f.icon}`}></i>
                            </div>
                            <h5 style={{ fontWeight: 700, color: '#1a237e', marginBottom: '8px' }}>{f.title}</h5>
                            <p style={{ color: '#78909c', fontSize: '0.9rem', margin: 0 }}>{f.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Announcements */}
            <h2 className="section-title">
                <i className="bi bi-megaphone text-primary"></i>Latest Announcements
            </h2>

            {loading && (
                <div className="spinner-wrapper">
                    <div className="spinner-border text-primary" />
                </div>
            )}

            {error && (
                <div className="alert alert-danger alert-custom">
                    <i className="bi bi-exclamation-circle me-2"></i>{error}
                </div>
            )}

            {!loading && announcements.length === 0 && (
                <div className="empty-state">
                    <i className="bi bi-megaphone d-block"></i>
                    <p>No announcements yet.</p>
                </div>
            )}

            <div className="row">
                {announcements.map(a => (
                    <div key={a.id} className="col-md-6 mb-4">
                        <div className="announcement-card">
                            <p className="announcement-title">
                                <i className="bi bi-pin-angle text-primary me-2"></i>{a.title}
                            </p>
                            <p className="announcement-content">{a.content}</p>
                            <p className="announcement-date">
                                <i className="bi bi-calendar3 me-1"></i>
                                {new Date(a.date).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;