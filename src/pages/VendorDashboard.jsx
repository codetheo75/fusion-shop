import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useVendor } from '../contexts/VendorContext';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import './VendorDashboard.css';

const VendorDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { getVendorProducts } = useVendor();

    const vendorProducts = getVendorProducts(user?.id || '');

    const stats = {
        totalProducts: vendorProducts.length,
        activeProducts: vendorProducts.filter(p => p.stock > 0).length,
        totalOrders: 0, // TODO: Implement orders
        revenue: 0 // TODO: Calculate from orders
    };

    return (
        <>
            <Navbar />
            <div className="vendor-dashboard">
                <div className="dashboard-header">
                    <div>
                        <h1>Vendor Dashboard</h1>
                        <p>Welcome back, {user?.name}!</p>
                    </div>
                    <Button onClick={() => navigate('/vendor/products/new')}>
                        Add New Product
                    </Button>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">📦</div>
                        <div className="stat-details">
                            <h3>Total Products</h3>
                            <p className="stat-value">{stats.totalProducts}</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">✅</div>
                        <div className="stat-details">
                            <h3>Active Products</h3>
                            <p className="stat-value">{stats.activeProducts}</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">🛒</div>
                        <div className="stat-details">
                            <h3>Total Orders</h3>
                            <p className="stat-value">{stats.totalOrders}</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">💰</div>
                        <div className="stat-details">
                            <h3>Revenue</h3>
                            <p className="stat-value">${stats.revenue.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <div className="dashboard-actions">
                    <div className="action-card" onClick={() => navigate('/vendor/products')}>
                        <div className="action-icon">📋</div>
                        <h3>Manage Products</h3>
                        <p>View, edit, and manage your product listings</p>
                    </div>

                    <div className="action-card" onClick={() => navigate('/vendor/orders')}>
                        <div className="action-icon">📊</div>
                        <h3>View Orders</h3>
                        <p>Track and manage customer orders</p>
                    </div>

                    <div className="action-card" onClick={() => navigate('/shop')}>
                        <div className="action-icon">🛍️</div>
                        <h3>Browse Shop</h3>
                        <p>View your products in the marketplace</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default VendorDashboard;
