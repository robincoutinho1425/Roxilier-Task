import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        address: ''
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const validatePassword = (pass) => {
        const re = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,16})/;
        return re.test(pass);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.name.length < 20 || formData.name.length > 60) {
            setError('Name must be 20-60 characters');
            return;
        }
        if (!validatePassword(formData.password)) {
            setError('Password must be 8-16 chars, include 1 uppercase and 1 special char');
            return;
        }

        try {
            await register({ ...formData, role: 'USER' });
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card glass">
                <h2 style={{ marginBottom: '30px', textAlign: 'center' }}>Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Min 20 characters"
                        />
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            required
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="8-16 chars, 1 Upper, 1 Special"
                        />
                    </div>
                    <div className="input-group">
                        <label>Address</label>
                        <textarea
                            rows="3"
                            required
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            style={{ background: 'rgba(15, 23, 42, 0.6)', color: 'white' }}
                        />
                    </div>
                    {error && <p className="error-msg">{error}</p>}
                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                        Sign Up
                    </button>
                </form>
                <p style={{ marginTop: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
