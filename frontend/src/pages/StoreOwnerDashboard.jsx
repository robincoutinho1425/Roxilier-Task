import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Star, TrendingUp, Users } from 'lucide-react';

const StoreOwnerDashboard = () => {
    const { user } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const config = { headers: { Authorization: `Bearer ${user.token}` } };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/store-owner/dashboard', config);
                setData(res.data);
                setLoading(false);
            } catch (err) { console.error(err); }
        };
        fetchData();
    }, []);

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <h1 style={{ marginBottom: '10px' }}>{data.storeName} Dashboard</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Performance insights for your store</p>

            <div className="stats-grid">
                <div className="stat-card glass">
                    <TrendingUp color="var(--primary)" size={32} />
                    <div className="stat-value">{parseFloat(data.averageRating).toFixed(1)}</div>
                    <div className="stat-label">Average Rating</div>
                </div>
                <div className="stat-card glass">
                    <Users color="var(--primary)" size={32} />
                    <div className="stat-value">{data.totalRatings}</div>
                    <div className="stat-label">Total Rated Users</div>
                </div>
            </div>

            <div className="glass" style={{ padding: '20px' }}>
                <h3>Rating History</h3>
                <table>
                    <thead>
                        <tr>
                            <th>User Name</th>
                            <th>Rating</th>
                            <th>Address</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.raters.map((r, i) => (
                            <tr key={i}>
                                <td>{r.user.name}</td>
                                <td style={{ fontWeight: 'bold' }}>
                                    <Star size={14} fill="gold" color="gold" style={{ marginRight: '5px' }} />
                                    {r.rating}
                                </td>
                                <td>{r.user.address}</td>
                                <td>{new Date(r.created_at).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StoreOwnerDashboard;
