import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAdmin } from '../contexts/AdminContext';
import './AdminNav.css';

const AdminNav = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const navItems = [
        { path: '/admin', icon: '📊', label: 'Dashboard' },
        { path: '/admin/vendors', icon: '🏪', label: 'Vendors' },
        { path: '/admin/products', icon: '📦', label: 'Products' },
        { path: '/admin/users', icon: '👥', label: 'Users' }
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="admin-nav">
            <div className="admin-nav-header">
                <h2>Admin Panel</h2>
                <p>{user?.name}</p>
            </div>

            <nav className="admin-nav-menu">
                {navItems.map(item => (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={`admin-nav-item ${window.location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="admin-nav-footer">
                <button onClick={() => navigate('/shop')} className="admin-nav-item">
                    <span className="nav-icon">🛍️</span>
                    <span>View Shop</span>
                </button>
                <button onClick={handleLogout} className="admin-nav-item logout-btn">
                    <span className="nav-icon">🚪</span>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default AdminNav;
