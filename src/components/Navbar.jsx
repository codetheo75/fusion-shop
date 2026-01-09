import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout, updateUser } = useAuth();
    const { getCartCount } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/shop" className="navbar-logo">
                    <span className="logo-icon">🛍️</span>
                    <span className="logo-text">FusionShop</span>
                </Link>

                <div className="navbar-menu">
                    <Link to="/shop" className="navbar-link">Shop</Link>

                    {user && (
                        <>
                            <Link to="/cart" className="navbar-cart">
                                <span className="cart-icon">🛒</span>
                                {getCartCount() > 0 && (
                                    <span className="cart-badge">{getCartCount()}</span>
                                )}
                            </Link>

                            <div className="navbar-user">
                                <button className="user-button">
                                    {user.avatar ? (
                                        <img src={user.avatar} alt={user.name} className="user-avatar" />
                                    ) : (
                                        <div className="user-avatar-placeholder">
                                            {user.name?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </button>
                                <div className="user-dropdown">
                                    <div className="dropdown-header">
                                        <p className="dropdown-name">{user.name}</p>
                                        <p className="dropdown-email">{user.email}</p>
                                    </div>
                                    <div className="dropdown-divider"></div>

                                    {user.role === 'customer' && (
                                        <button
                                            className="dropdown-item"
                                            onClick={() => {
                                                updateUser({ role: 'vendor' });
                                                navigate('/vendor/dashboard');
                                            }}
                                        >
                                            🏪 Become a Vendor
                                        </button>
                                    )}

                                    {user.role === 'vendor' && (
                                        <button
                                            className="dropdown-item"
                                            onClick={() => navigate('/vendor/dashboard')}
                                        >
                                            🏪 Vendor Dashboard
                                        </button>
                                    )}

                                    {user.role === 'admin' && (
                                        <button
                                            className="dropdown-item"
                                            onClick={() => navigate('/admin')}
                                        >
                                            ⚙️ Admin Panel
                                        </button>
                                    )}

                                    <button className="dropdown-item" onClick={handleLogout}>
                                        Logout
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {!user && (
                        <>
                            <Link to="/login" className="navbar-link">Login</Link>
                            <Link to="/signup" className="navbar-button">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
