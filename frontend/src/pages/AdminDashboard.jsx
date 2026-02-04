import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Users, Store as StoreIcon, Star, Plus } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
    const [users, setUsers] = useState([]);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);

    // Forms State
    const [showUserForm, setShowUserForm] = useState(false);
    const [showStoreForm, setShowStoreForm] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'USER' });
    const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerEmail: '' });

    const config = { headers: { Authorization: `Bearer ${user.token}` } };

    const fetchData = async () => {
        try {
            const [resStats, resUsers, resStores] = await Promise.all([
                axios.get('http://localhost:5000/api/admin/dashboard', config),
                axios.get('http://localhost:5000/api/admin/users', config),
                axios.get('http://localhost:5000/api/admin/stores', config)
            ]);
            setStats(resStats.data);
            setUsers(resUsers.data);
            setStores(resStores.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/admin/users', newUser, config);
            setShowUserForm(false);
            fetchData();
        } catch (err) { alert(err.response?.data?.message || 'Failed'); }
    };

    const handleAddStore = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/admin/stores', newStore, config);
            setShowStoreForm(false);
            fetchData();
        } catch (err) { alert(err.response?.data?.message || 'Failed'); }
    };

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <h1 style={{ marginBottom: '30px' }}>System Administrator Dashboard</h1>

            <div className="stats-grid">
                <div className="stat-card glass">
                    <Users color="var(--primary)" size={32} />
                    <div className="stat-value">{stats.totalUsers}</div>
                    <div className="stat-label">Total Users</div>
                </div>
                <div className="stat-card glass">
                    <StoreIcon color="var(--primary)" size={32} />
                    <div className="stat-value">{stats.totalStores}</div>
                    <div className="stat-label">Total Stores</div>
                </div>
                <div className="stat-card glass">
                    <Star color="var(--primary)" size={32} />
                    <div className="stat-value">{stats.totalRatings}</div>
                    <div className="stat-label">Total Ratings</div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                <button className="btn-primary" onClick={() => setShowUserForm(!showUserForm)}>
                    <Plus size={18} inline /> Add User
                </button>
                <button className="btn-primary" onClick={() => setShowStoreForm(!showStoreForm)}>
                    <Plus size={18} inline /> Add Store
                </button>
            </div>

            {showUserForm && (
                <form className="glass" style={{ padding: '20px', marginBottom: '30px' }} onSubmit={handleAddUser}>
                    <h3>Add New User</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                        <input placeholder="Name" required onChange={e => setNewUser({ ...newUser, name: e.target.value })} />
                        <input placeholder="Email" type="email" required onChange={e => setNewUser({ ...newUser, email: e.target.value })} />
                        <input placeholder="Password" type="password" required onChange={e => setNewUser({ ...newUser, password: e.target.value })} />
                        <input placeholder="Address" required onChange={e => setNewUser({ ...newUser, address: e.target.value })} />
                        <select onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
                            <option value="USER">Normal User</option>
                            <option value="ADMIN">Admin</option>
                            <option value="STORE_OWNER">Store Owner</option>
                        </select>
                    </div>
                    <button type="submit" className="btn-primary" style={{ marginTop: '15px' }}>Save User</button>
                </form>
            )}

            {showStoreForm && (
                <form className="glass" style={{ padding: '20px', marginBottom: '30px' }} onSubmit={handleAddStore}>
                    <h3>Add New Store</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                        <input placeholder="Store Name" required onChange={e => setNewStore({ ...newStore, name: e.target.value })} />
                        <input placeholder="Store Email" type="email" required onChange={e => setNewStore({ ...newStore, email: e.target.value })} />
                        <input placeholder="Address" required onChange={e => setNewStore({ ...newStore, address: e.target.value })} />
                        <input placeholder="Owner Email" required onChange={e => setNewStore({ ...newStore, ownerEmail: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-primary" style={{ marginTop: '15px' }}>Save Store</button>
                </form>
            )}

            <div className="glass" style={{ padding: '20px', marginBottom: '30px' }}>
                <h3>Manage Users</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td style={{ color: u.role === 'ADMIN' ? 'gold' : 'inherit' }}>{u.role}</td>
                                <td>{u.address}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="glass" style={{ padding: '20px' }}>
                <h3>Stores Overview</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Store Name</th>
                            <th>Email</th>
                            <th>Avg Rating</th>
                            <th>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stores.map(s => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.email}</td>
                                <td>
                                    <Star size={14} fill="gold" color="gold" /> {parseFloat(s.averageRating || 0).toFixed(1)}
                                </td>
                                <td>{s.address}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
