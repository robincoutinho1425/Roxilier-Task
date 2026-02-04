import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Star, Search } from 'lucide-react';

const UserDashboard = () => {
    const { user } = useAuth();
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const config = { headers: { Authorization: `Bearer ${user.token}` } };

    const fetchStores = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/user/stores?search=${search}`, config);
            setStores(res.data);
            setLoading(false);
        } catch (err) { console.error(err); }
    };

    useEffect(() => {
        fetchStores();
    }, [search]);

    const handleRate = async (storeId, rating) => {
        try {
            await axios.post('http://localhost:5000/api/user/rate', { store_id: storeId, rating }, config);
            fetchStores(); // Refresh to show new avg and user rating
        } catch (err) { alert('Failed to submit rating'); }
    };

    if (loading) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1>Stores</h1>
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search style={{ position: 'absolute', left: '10px', top: '12px', color: 'var(--text-muted)' }} size={20} />
                    <input
                        style={{ paddingLeft: '40px' }}
                        placeholder="Search stores..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {stores.map(store => {
                    const userRating = store.userRating?.[0]?.rating;
                    return (
                        <div key={store.id} className="glass" style={{ padding: '20px' }}>
                            <h3 style={{ marginBottom: '10px' }}>{store.name}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '15px' }}>{store.address}</p>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <div>
                                    <label>Average Rating</label>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <Star size={20} fill="gold" color="gold" />
                                        {parseFloat(store.averageRating || 0).toFixed(1)}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <label>Your Rating</label>
                                    <div style={{ color: userRating ? 'var(--primary)' : 'var(--text-muted)', fontWeight: 'bold' }}>
                                        {userRating ? `${userRating} / 5` : 'Not rated'}
                                    </div>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '15px' }}>
                                <label>Submit / Update Rating</label>
                                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button
                                            key={star}
                                            onClick={() => handleRate(store.id, star)}
                                            style={{
                                                padding: '8px',
                                                background: userRating === star ? 'var(--primary)' : 'transparent',
                                                border: '1px solid var(--glass-border)',
                                                color: 'white',
                                                flex: 1
                                            }}
                                        >
                                            {star}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default UserDashboard;
