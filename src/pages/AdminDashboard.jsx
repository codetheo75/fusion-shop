import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../contexts/AdminContext';
import AdminNav from '../components/AdminNav';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { platformStats } = useAdmin();

    const stats = [
        { icon: '👥', label: 'Total Users', value: platformStats.totalUsers, color: 'blue' },
        { icon: '🏪', label: 'Vendors', value: platformStats.totalVendors, color: 'green' },
        { icon: '📦', label: 'Products', value: platformStats.totalProducts, color: 'orange' },
        { icon: '💰', label: 'Revenue', value: `$${platformStats.totalRevenue}`, color: 'purple' }
    ];

    const quickActions = [
        {
            title: 'Manage Vendors',
            description: 'View, approve, and manage vendor accounts',
            icon: '🏪',
            path: '/admin/vendors'
        },
        {
            title: 'Manage Products',
            description: 'Oversee all products in the marketplace',
            icon: '📦',
            path: '/admin/products'
        },
        {
            title: 'Manage Users',
            description: 'View and manage user accounts',
            icon: '👥',
            path: '/admin/users'
        }
    ];

    return (
        <div className="admin-layout">
            <AdminNav />
            <div className="admin-content">
                <div className="admin-dashboard">
                    <div className="dashboard-header">
                        <h1>Admin Dashboard</h1>
                        <p>Platform Overview & Management</p>
                    </div>

                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card">
                                <div className="stat-icon">{stat.icon}</div>
                                <div className="stat-details">
                                    <p className="stat-label">{stat.label}</p>
                                    <p className="stat-value">{stat.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="quick-actions">
                        <h2>Quick Actions</h2>
                        <div className="actions-grid">
                            {quickActions.map((action, index) => (
                                <div
                                    key={index}
                                    className="action-card"
                                    onClick={() => navigate(action.path)}
                                >
                                    <div className="action-icon">{action.icon}</div>
                                    <h3>{action.title}</h3>
                                    <p>{action.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
