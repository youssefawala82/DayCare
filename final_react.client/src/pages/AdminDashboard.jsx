import { useEffect, useState } from 'react';
import api from '../services/Api';

function AdminDashboard() {
    const [children, setChildren] = useState([]);
    const [enrollments, setEnrollments] = useState([]);
    const [reports, setReports] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('children');
    const [reportForm, setReportForm] = useState({ childId: '', notes: '' });
    const [attendanceForm, setAttendanceForm] = useState({ childId: '', isPresent: true });
    const [announcementForm, setAnnouncementForm] = useState({ title: '', content: '' });
    const [editAnnouncement, setEditAnnouncement] = useState(null);
    const [msg, setMsg] = useState({ text: '', type: '' });

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [cRes, eRes, rRes, aRes, anRes] = await Promise.all([
                    api.get('/children'), api.get('/enrollments'),
                    api.get('/dailyreports'), api.get('/attendance'), api.get('/announcements')
                ]);
                setChildren(cRes.data); setEnrollments(eRes.data);
                setReports(rRes.data); setAttendance(aRes.data); setAnnouncements(anRes.data);
            } catch { setError('Failed to load data.'); }
            finally { setLoading(false); }
        };
        fetchData();
    }, []);

    const loadData = async () => {
        try {
            const [cRes, eRes, rRes, aRes, anRes] = await Promise.all([
                api.get('/children'), api.get('/enrollments'),
                api.get('/dailyreports'), api.get('/attendance'), api.get('/announcements')
            ]);
            setChildren(cRes.data); setEnrollments(eRes.data);
            setReports(rRes.data); setAttendance(aRes.data); setAnnouncements(anRes.data);
        } catch { setError('Failed to load data.'); }
    };

    const showMsg = (text, type = 'success') => { setMsg({ text, type }); setTimeout(() => setMsg({ text: '', type: '' }), 3000); };

    const handleEnrollmentStatus = async (id, status) => {
        try { await api.put(`/enrollments/${id}`, { status }); loadData(); showMsg(`Enrollment ${status}!`); }
        catch { showMsg('Failed to update enrollment.', 'danger'); }
    };

    const handleDeleteChild = async (id) => {
        if (!confirm('Delete this child?')) return;
        try { await api.delete(`/children/${id}`); loadData(); showMsg('Child deleted!'); }
        catch { showMsg('Failed to delete.', 'danger'); }
    };

    const handleAddReport = async (e) => {
        e.preventDefault();
        try {
            await api.post('/dailyreports', { childId: parseInt(reportForm.childId), notes: reportForm.notes });
            setReportForm({ childId: '', notes: '' }); loadData(); showMsg('Report added!');
        } catch { showMsg('Failed to add report.', 'danger'); }
    };

    const handleDeleteReport = async (id) => {
        if (!confirm('Delete this report?')) return;
        try { await api.delete(`/dailyreports/${id}`); loadData(); showMsg('Report deleted!'); }
        catch { showMsg('Failed to delete.', 'danger'); }
    };

    const handleMarkAttendance = async (e) => {
        e.preventDefault();
        try {
            await api.post('/attendance', { childId: parseInt(attendanceForm.childId), isPresent: attendanceForm.isPresent === 'true' || attendanceForm.isPresent === true });
            setAttendanceForm({ childId: '', isPresent: true }); loadData(); showMsg('Attendance marked!');
        } catch { showMsg('Failed to mark attendance.', 'danger'); }
    };

    const handleDeleteAttendance = async (id) => {
        if (!confirm('Delete this record?')) return;
        try { await api.delete(`/attendance/${id}`); loadData(); showMsg('Record deleted!'); }
        catch { showMsg('Failed to delete.', 'danger'); }
    };

    const handleSaveAnnouncement = async (e) => {
        e.preventDefault();
        try {
            if (editAnnouncement) {
                await api.put(`/announcements/${editAnnouncement.id}`, announcementForm);
                setEditAnnouncement(null); showMsg('Announcement updated!');
            } else {
                await api.post('/announcements', announcementForm);
                showMsg('Announcement added!');
            }
            setAnnouncementForm({ title: '', content: '' }); loadData();
        } catch { showMsg('Failed to save.', 'danger'); }
    };

    const handleDeleteAnnouncement = async (id) => {
        if (!confirm('Delete this announcement?')) return;
        try { await api.delete(`/announcements/${id}`); loadData(); showMsg('Announcement deleted!'); }
        catch { showMsg('Failed to delete.', 'danger'); }
    };

    const tabs = [
        { key: 'children', label: 'Children', icon: 'bi-people' },
        { key: 'enrollments', label: 'Enrollments', icon: 'bi-clipboard' },
        { key: 'reports', label: 'Reports', icon: 'bi-file-text' },
        { key: 'attendance', label: 'Attendance', icon: 'bi-calendar-check' },
        { key: 'announcements', label: 'Announcements', icon: 'bi-megaphone' },
    ];

    if (loading) return (
        <div className="spinner-wrapper">
            <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />
        </div>
    );

    return (
        <div>
            {/* Welcome Banner */}
            <div className="welcome-banner mb-4">
                <div>
                    <h3><i className="bi bi-speedometer2 me-2"></i>Admin Dashboard</h3>
                    <p>Manage all daycare operations from one place.</p>
                </div>
                <div className="welcome-avatar">
                    <i className="bi bi-shield-check"></i>
                </div>
            </div>

            {error && <div className="alert alert-danger alert-custom mb-4">{error}</div>}
            {msg.text && <div className={`alert alert-${msg.type} alert-custom mb-4`}><i className={`bi ${msg.type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle'} me-2`}></i>{msg.text}</div>}

            {/* Stat Cards */}
            <div className="row mb-4">
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-blue"><i className="bi bi-people"></i></div>
                        <div><div className="stat-number">{children.length}</div><div className="stat-label">Children</div></div>
                    </div>
                </div>
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-orange"><i className="bi bi-clipboard"></i></div>
                        <div><div className="stat-number">{enrollments.length}</div><div className="stat-label">Enrollments</div></div>
                    </div>
                </div>
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-green"><i className="bi bi-file-text"></i></div>
                        <div><div className="stat-number">{reports.length}</div><div className="stat-label">Reports</div></div>
                    </div>
                </div>
                <div className="col-md-3 col-6 mb-3">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-purple"><i className="bi bi-megaphone"></i></div>
                        <div><div className="stat-number">{announcements.length}</div><div className="stat-label">Announcements</div></div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <ul className="nav nav-tabs-custom">
                {tabs.map(tab => (
                    <li className="nav-item" key={tab.key}>
                        <button className={`nav-link ${activeTab === tab.key ? 'active' : ''}`}
                            onClick={() => { setActiveTab(tab.key); setMsg({ text: '', type: '' }); }}>
                            <i className={`bi ${tab.icon} me-1`}></i>{tab.label}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Children Tab */}
            {activeTab === 'children' && (
                <div className="card-custom">
                    <div className="card-header-custom card-header-blue">
                        <i className="bi bi-people"></i> All Children
                    </div>
                    <div className="p-4">
                        {children.length === 0 ? (
                            <div className="empty-state"><i className="bi bi-people d-block"></i><p>No children registered yet.</p></div>
                        ) : (
                            <table className="table table-custom">
                                <thead><tr><th>Name</th><th>Age</th><th>Parent</th><th>Action</th></tr></thead>
                                <tbody>
                                    {children.map(c => (
                                        <tr key={c.id}>
                                            <td><i className="bi bi-person me-1 text-primary"></i>{c.fullName}</td>
                                            <td>{c.age} years</td>
                                            <td>{c.parent?.fullName}</td>
                                            <td>
                                                <button className="btn btn-danger-custom btn-sm" onClick={() => handleDeleteChild(c.id)}>
                                                    <i className="bi bi-trash me-1"></i>Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}

            {/* Enrollments Tab */}
            {activeTab === 'enrollments' && (
                <div className="card-custom">
                    <div className="card-header-custom card-header-orange">
                        <i className="bi bi-clipboard"></i> Enrollment Requests
                    </div>
                    <div className="p-4">
                        {enrollments.length === 0 ? (
                            <div className="empty-state"><i className="bi bi-clipboard d-block"></i><p>No enrollment requests.</p></div>
                        ) : (
                            <table className="table table-custom">
                                <thead><tr><th>Child</th><th>Parent</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
                                <tbody>
                                    {enrollments.map(e => (
                                        <tr key={e.id}>
                                            <td>{e.child?.fullName}</td>
                                            <td>{e.child?.parent?.fullName}</td>
                                            <td>
                                                <span className={`badge-${e.status === 'Approved' ? 'approved' : e.status === 'Rejected' ? 'rejected' : 'pending'}`}>
                                                    <i className={`bi ${e.status === 'Approved' ? 'bi-check-circle' : e.status === 'Rejected' ? 'bi-x-circle' : 'bi-clock'} me-1`}></i>
                                                    {e.status}
                                                </span>
                                            </td>
                                            <td>{new Date(e.enrollDate).toLocaleDateString()}</td>
                                            <td className="d-flex gap-2">
                                                <button className="btn btn-success-custom btn-sm" onClick={() => handleEnrollmentStatus(e.id, 'Approved')}>
                                                    <i className="bi bi-check-lg me-1"></i>Approve
                                                </button>
                                                <button className="btn btn-danger-custom btn-sm" onClick={() => handleEnrollmentStatus(e.id, 'Rejected')}>
                                                    <i className="bi bi-x-lg me-1"></i>Reject
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'reports' && (
                <div>
                    <div className="card-custom mb-4">
                        <div className="card-header-custom card-header-teal">
                            <i className="bi bi-plus-circle"></i> Add Daily Report
                        </div>
                        <div className="p-4">
                            <form onSubmit={handleAddReport} className="row g-3">
                                <div className="col-md-4">
                                    <select className="form-control form-control-custom" value={reportForm.childId}
                                        onChange={e => setReportForm({ ...reportForm, childId: e.target.value })}>
                                        <option value="">Select Child</option>
                                        {children.map(c => <option key={c.id} value={c.id}>{c.fullName}</option>)}
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <input type="text" className="form-control form-control-custom" placeholder="Notes about the child today..."
                                        value={reportForm.notes} onChange={e => setReportForm({ ...reportForm, notes: e.target.value })} />
                                </div>
                                <div className="col-md-2">
                                    <button type="submit" className="btn btn-primary-custom w-100 py-2">
                                        <i className="bi bi-plus-circle me-1"></i>Add
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="card-custom">
                        <div className="card-header-custom card-header-teal">
                            <i className="bi bi-file-text"></i> All Reports
                        </div>
                        <div className="p-4">
                            {reports.length === 0 ? (
                                <div className="empty-state"><i className="bi bi-file-text d-block"></i><p>No reports yet.</p></div>
                            ) : (
                                <table className="table table-custom">
                                    <thead><tr><th>Child</th><th>Notes</th><th>Date</th><th>Action</th></tr></thead>
                                    <tbody>
                                        {reports.map(r => (
                                            <tr key={r.id}>
                                                <td>{r.child?.fullName}</td>
                                                <td>{r.notes}</td>
                                                <td>{new Date(r.date).toLocaleDateString()}</td>
                                                <td>
                                                    <button className="btn btn-danger-custom btn-sm" onClick={() => handleDeleteReport(r.id)}>
                                                        <i className="bi bi-trash me-1"></i>Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Attendance Tab */}
            {activeTab === 'attendance' && (
                <div>
                    <div className="card-custom mb-4">
                        <div className="card-header-custom card-header-gray">
                            <i className="bi bi-plus-circle"></i> Mark Attendance
                        </div>
                        <div className="p-4">
                            <form onSubmit={handleMarkAttendance} className="row g-3">
                                <div className="col-md-4">
                                    <select className="form-control form-control-custom" value={attendanceForm.childId}
                                        onChange={e => setAttendanceForm({ ...attendanceForm, childId: e.target.value })}>
                                        <option value="">Select Child</option>
                                        {children.map(c => <option key={c.id} value={c.id}>{c.fullName}</option>)}
                                    </select>
                                </div>
                                <div className="col-md-4">
                                    <select className="form-control form-control-custom" value={attendanceForm.isPresent}
                                        onChange={e => setAttendanceForm({ ...attendanceForm, isPresent: e.target.value })}>
                                        <option value="true">Present</option>
                                        <option value="false">Absent</option>
                                    </select>
                                </div>
                                <div className="col-md-4">
                                    <button type="submit" className="btn btn-primary-custom w-100 py-2">
                                        <i className="bi bi-check-circle me-1"></i>Mark
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="card-custom">
                        <div className="card-header-custom card-header-gray">
                            <i className="bi bi-calendar-check"></i> All Attendance
                        </div>
                        <div className="p-4">
                            {attendance.length === 0 ? (
                                <div className="empty-state"><i className="bi bi-calendar-check d-block"></i><p>No attendance records.</p></div>
                            ) : (
                                <table className="table table-custom">
                                    <thead><tr><th>Child</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
                                    <tbody>
                                        {attendance.map(a => (
                                            <tr key={a.id}>
                                                <td>{a.child?.fullName}</td>
                                                <td>{new Date(a.date).toLocaleDateString()}</td>
                                                <td>
                                                    <span className={a.isPresent ? 'badge-present' : 'badge-absent'}>
                                                        <i className={`bi ${a.isPresent ? 'bi-check-circle' : 'bi-x-circle'} me-1`}></i>
                                                        {a.isPresent ? 'Present' : 'Absent'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button className="btn btn-danger-custom btn-sm" onClick={() => handleDeleteAttendance(a.id)}>
                                                        <i className="bi bi-trash me-1"></i>Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Announcements Tab */}
            {activeTab === 'announcements' && (
                <div>
                    <div className="card-custom mb-4">
                        <div className="card-header-custom card-header-blue">
                            <i className={`bi ${editAnnouncement ? 'bi-pencil' : 'bi-plus-circle'}`}></i>
                            {editAnnouncement ? ' Edit Announcement' : ' Add Announcement'}
                        </div>
                        <div className="p-4">
                            <form onSubmit={handleSaveAnnouncement} className="row g-3">
                                <div className="col-md-4">
                                    <input type="text" className="form-control form-control-custom" placeholder="Title"
                                        value={announcementForm.title} onChange={e => setAnnouncementForm({ ...announcementForm, title: e.target.value })} />
                                </div>
                                <div className="col-md-6">
                                    <input type="text" className="form-control form-control-custom" placeholder="Content"
                                        value={announcementForm.content} onChange={e => setAnnouncementForm({ ...announcementForm, content: e.target.value })} />
                                </div>
                                <div className="col-md-2">
                                    <button type="submit" className="btn btn-primary-custom w-100 py-2">
                                        <i className={`bi ${editAnnouncement ? 'bi-save' : 'bi-plus-circle'} me-1`}></i>
                                        {editAnnouncement ? 'Update' : 'Add'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="card-custom">
                        <div className="card-header-custom card-header-blue">
                            <i className="bi bi-megaphone"></i> All Announcements
                        </div>
                        <div className="p-4">
                            {announcements.length === 0 ? (
                                <div className="empty-state"><i className="bi bi-megaphone d-block"></i><p>No announcements yet.</p></div>
                            ) : (
                                <table className="table table-custom">
                                    <thead><tr><th>Title</th><th>Content</th><th>Date</th><th>Actions</th></tr></thead>
                                    <tbody>
                                        {announcements.map(a => (
                                            <tr key={a.id}>
                                                <td><strong>{a.title}</strong></td>
                                                <td>{a.content}</td>
                                                <td>{new Date(a.date).toLocaleDateString()}</td>
                                                <td className="d-flex gap-2">
                                                    <button className="btn btn-warning-custom btn-sm"
                                                        onClick={() => { setEditAnnouncement(a); setAnnouncementForm({ title: a.title, content: a.content }); }}>
                                                        <i className="bi bi-pencil me-1"></i>Edit
                                                    </button>
                                                    <button className="btn btn-danger-custom btn-sm" onClick={() => handleDeleteAnnouncement(a.id)}>
                                                        <i className="bi bi-trash me-1"></i>Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminDashboard;