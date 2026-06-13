import { useEffect, useState } from 'react';
import api from '../services/Api';

function ParentDashboard() {
    const parentId = localStorage.getItem('userId');
    const name = localStorage.getItem('name');

    const [children, setChildren] = useState([]);
    const [enrollments, setEnrollments] = useState([]);
    const [reports, setReports] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [childForm, setChildForm] = useState({ fullName: '', age: '' });
    const [childMsg, setChildMsg] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const childRes = await api.get(`/children/parent/${parentId}`);
                setChildren(childRes.data);

                const allEnrollments = [], allReports = [], allAttendance = [];
                for (const child of childRes.data) {
                    const eRes = await api.get(`/enrollments/child/${child.id}`);
                    allEnrollments.push(...eRes.data);
                    const rRes = await api.get(`/dailyreports/child/${child.id}`);
                    allReports.push(...rRes.data);
                    const aRes = await api.get(`/attendance/child/${child.id}`);
                    allAttendance.push(...aRes.data);
                }
                setEnrollments(allEnrollments);
                setReports(allReports);
                setAttendance(allAttendance);
            } catch {
                setError('Failed to load data.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const childRes = await api.get(`/children/parent/${parentId}`);
            setChildren(childRes.data);

            const allEnrollments = [], allReports = [], allAttendance = [];
            for (const child of childRes.data) {
                const eRes = await api.get(`/enrollments/child/${child.id}`);
                allEnrollments.push(...eRes.data);
                const rRes = await api.get(`/dailyreports/child/${child.id}`);
                allReports.push(...rRes.data);
                const aRes = await api.get(`/attendance/child/${child.id}`);
                allAttendance.push(...aRes.data);
            }
            setEnrollments(allEnrollments);
            setReports(allReports);
            setAttendance(allAttendance);
        } catch {
            setError('Failed to load data.');
        } finally {
            setLoading(false);
        }
    };

    const handleAddChild = async (e) => {
        e.preventDefault();
        setChildMsg('');
        if (!childForm.fullName || !childForm.age) {
            setChildMsg('All fields are required.');
            return;
        }
        try {
            await api.post('/children', {
                fullName: childForm.fullName,
                age: parseInt(childForm.age),
                parentId: parseInt(parentId)
            });
            setChildForm({ fullName: '', age: '' });
            setChildMsg('success');
            loadData();
        } catch {
            setChildMsg('error');
        }
    };

    const handleEnroll = async (childId) => {
        try {
            await api.post('/enrollments', { childId });
            loadData();
        } catch {
            alert('Failed to enroll.');
        }
    };

    if (loading) return (
        <div className="spinner-wrapper">
            <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />
        </div>
    );

    return (
        <div>
            {/* Welcome Banner */}
            <div className="welcome-banner">
                <div>
                    <h3><i className="bi bi-hand-wave me-2"></i>Welcome, {name}!</h3>
                    <p>Manage your children's daycare enrollment and track their progress.</p>
                </div>
                <div className="welcome-avatar">
                    <i className="bi bi-person-circle"></i>
                </div>
            </div>

            {error && <div className="alert alert-danger alert-custom mb-4"><i className="bi bi-exclamation-circle me-2"></i>{error}</div>}

            {/* Stat Cards */}
            <div className="row mb-4">
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-blue"><i className="bi bi-people"></i></div>
                        <div>
                            <div className="stat-number">{children.length}</div>
                            <div className="stat-label">Children</div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-orange"><i className="bi bi-clipboard"></i></div>
                        <div>
                            <div className="stat-number">{enrollments.length}</div>
                            <div className="stat-label">Enrollments</div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-green"><i className="bi bi-file-text"></i></div>
                        <div>
                            <div className="stat-number">{reports.length}</div>
                            <div className="stat-label">Reports</div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-purple"><i className="bi bi-calendar-check"></i></div>
                        <div>
                            <div className="stat-number">{attendance.length}</div>
                            <div className="stat-label">Attendance</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Child */}
            <div className="card-custom mb-4">
                <div className="card-header-custom card-header-blue">
                    <i className="bi bi-person-plus"></i> Add a Child
                </div>
                <div className="p-4">
                    {childMsg === 'success' && (
                        <div className="alert alert-success alert-custom mb-3">
                            <i className="bi bi-check-circle me-2"></i>Child added successfully!
                        </div>
                    )}
                    {childMsg === 'error' && (
                        <div className="alert alert-danger alert-custom mb-3">
                            <i className="bi bi-exclamation-circle me-2"></i>Failed to add child.
                        </div>
                    )}
                    {childMsg && childMsg !== 'success' && childMsg !== 'error' && (
                        <div className="alert alert-warning alert-custom mb-3">{childMsg}</div>
                    )}
                    <form onSubmit={handleAddChild} className="row g-3">
                        <div className="col-md-5">
                            <input type="text" className="form-control form-control-custom"
                                placeholder="Child's Full Name"
                                value={childForm.fullName}
                                onChange={e => setChildForm({ ...childForm, fullName: e.target.value })} />
                        </div>
                        <div className="col-md-3">
                            <input type="number" className="form-control form-control-custom"
                                placeholder="Age (1-12)" min="1" max="12"
                                value={childForm.age}
                                onChange={e => setChildForm({ ...childForm, age: e.target.value })} />
                        </div>
                        <div className="col-md-4">
                            <button type="submit" className="btn btn-primary-custom w-100 py-2">
                                <i className="bi bi-plus-circle me-2"></i>Add Child
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* My Children */}
            <div className="card-custom mb-4">
                <div className="card-header-custom card-header-green">
                    <i className="bi bi-people"></i> My Children
                </div>
                <div className="p-4">
                    {children.length === 0 ? (
                        <div className="empty-state">
                            <i className="bi bi-people d-block"></i>
                            <p>No children added yet.</p>
                        </div>
                    ) : (
                        <table className="table table-custom">
                            <thead>
                                <tr>
                                    <th><i className="bi bi-person me-1"></i>Name</th>
                                    <th><i className="bi bi-123 me-1"></i>Age</th>
                                    <th><i className="bi bi-gear me-1"></i>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {children.map(c => (
                                    <tr key={c.id}>
                                        <td>{c.fullName}</td>
                                        <td>{c.age} years</td>
                                        <td>
                                            <button className="btn btn-primary-custom btn-sm"
                                                onClick={() => handleEnroll(c.id)}>
                                                <i className="bi bi-clipboard-plus me-1"></i>Request Enrollment
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Enrollments */}
            <div className="card-custom mb-4">
                <div className="card-header-custom card-header-orange">
                    <i className="bi bi-clipboard"></i> Enrollment Status
                </div>
                <div className="p-4">
                    {enrollments.length === 0 ? (
                        <div className="empty-state">
                            <i className="bi bi-clipboard d-block"></i>
                            <p>No enrollment requests yet.</p>
                        </div>
                    ) : (
                        <table className="table table-custom">
                            <thead>
                                <tr><th>Child</th><th>Status</th><th>Date</th></tr>
                            </thead>
                            <tbody>
                                {enrollments.map(e => (
                                    <tr key={e.id}>
                                        <td>{e.child?.fullName}</td>
                                        <td>
                                            <span className={`badge-${e.status === 'Approved' ? 'approved' : e.status === 'Rejected' ? 'rejected' : 'pending'}`}>
                                                <i className={`bi ${e.status === 'Approved' ? 'bi-check-circle' : e.status === 'Rejected' ? 'bi-x-circle' : 'bi-clock'} me-1`}></i>
                                                {e.status}
                                            </span>
                                        </td>
                                        <td><i className="bi bi-calendar3 me-1"></i>{new Date(e.enrollDate).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Daily Reports */}
            <div className="card-custom mb-4">
                <div className="card-header-custom card-header-teal">
                    <i className="bi bi-file-text"></i> Daily Reports
                </div>
                <div className="p-4">
                    {reports.length === 0 ? (
                        <div className="empty-state">
                            <i className="bi bi-file-text d-block"></i>
                            <p>No reports yet.</p>
                        </div>
                    ) : (
                        <table className="table table-custom">
                            <thead>
                                <tr><th>Child</th><th>Notes</th><th>Date</th></tr>
                            </thead>
                            <tbody>
                                {reports.map(r => (
                                    <tr key={r.id}>
                                        <td>{r.child?.fullName}</td>
                                        <td>{r.notes}</td>
                                        <td><i className="bi bi-calendar3 me-1"></i>{new Date(r.date).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Attendance */}
            <div className="card-custom mb-4">
                <div className="card-header-custom card-header-gray">
                    <i className="bi bi-calendar-check"></i> Attendance
                </div>
                <div className="p-4">
                    {attendance.length === 0 ? (
                        <div className="empty-state">
                            <i className="bi bi-calendar-check d-block"></i>
                            <p>No attendance records yet.</p>
                        </div>
                    ) : (
                        <table className="table table-custom">
                            <thead>
                                <tr><th>Child</th><th>Date</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                {attendance.map(a => (
                                    <tr key={a.id}>
                                        <td>{a.child?.fullName}</td>
                                        <td><i className="bi bi-calendar3 me-1"></i>{new Date(a.date).toLocaleDateString()}</td>
                                        <td>
                                            <span className={a.isPresent ? 'badge-present' : 'badge-absent'}>
                                                <i className={`bi ${a.isPresent ? 'bi-check-circle' : 'bi-x-circle'} me-1`}></i>
                                                {a.isPresent ? 'Present' : 'Absent'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ParentDashboard;