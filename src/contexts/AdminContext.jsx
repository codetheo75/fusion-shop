import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const AdminContext = createContext(null);

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (!context) {
        throw new Error('useAdmin must be used within an AdminProvider');
    }
    return context;
};

export const AdminProvider = ({ children }) => {
    const { user } = useAuth();
    const [allUsers, setAllUsers] = useState([]);
    const [platformStats, setPlatformStats] = useState({
        totalUsers: 0,
        totalVendors: 0,
        totalProducts: 0,
        totalRevenue: 0
    });

    useEffect(() => {
        loadUsers();
        calculateStats();
    }, []);

    const loadUsers = () => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        setAllUsers(users.map(({ password, ...user }) => user)); // Remove passwords
    };

    const calculateStats = () => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const vendorProducts = JSON.parse(localStorage.getItem('vendorProducts') || '[]');

        setPlatformStats({
            totalUsers: users.filter(u => u.role === 'customer').length,
            totalVendors: users.filter(u => u.role === 'vendor').length,
            totalProducts: vendorProducts.length,
            totalRevenue: 0 // TODO: Calculate from orders
        });
    };

    // User Management
    const getAllUsers = () => allUsers;

    const updateUserRole = (userId, newRole) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === userId);

        if (userIndex !== -1) {
            users[userIndex].role = newRole;
            localStorage.setItem('users', JSON.stringify(users));
            loadUsers();
            calculateStats();
        }
    };

    const deleteUser = (userId) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const filteredUsers = users.filter(u => u.id !== userId);
        localStorage.setItem('users', JSON.stringify(filteredUsers));
        loadUsers();
        calculateStats();
    };

    const suspendUser = (userId) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === userId);

        if (userIndex !== -1) {
            users[userIndex].suspended = true;
            localStorage.setItem('users', JSON.stringify(users));
            loadUsers();
        }
    };

    // Vendor Management
    const getAllVendors = () => {
        return allUsers.filter(u => u.role === 'vendor');
    };

    const getVendorProducts = (vendorId) => {
        const products = JSON.parse(localStorage.getItem('vendorProducts') || '[]');
        return products.filter(p => p.vendorId === vendorId);
    };

    // Product Management
    const getAllProducts = () => {
        return JSON.parse(localStorage.getItem('vendorProducts') || '[]');
    };

    const deleteProduct = (productId) => {
        const products = JSON.parse(localStorage.getItem('vendorProducts') || '[]');
        const filtered = products.filter(p => p.id !== productId);
        localStorage.setItem('vendorProducts', JSON.stringify(filtered));
        calculateStats();
    };

    const updateProduct = (productId, updates) => {
        const products = JSON.parse(localStorage.getItem('vendorProducts') || '[]');
        const index = products.findIndex(p => p.id === productId);

        if (index !== -1) {
            products[index] = { ...products[index], ...updates };
            localStorage.setItem('vendorProducts', JSON.stringify(products));
        }
    };

    const value = {
        platformStats,
        getAllUsers,
        updateUserRole,
        deleteUser,
        suspendUser,
        getAllVendors,
        getVendorProducts,
        getAllProducts,
        deleteProduct,
        updateProduct,
        refreshStats: calculateStats
    };

    // Only provide admin context if user is admin
    if (user?.role !== 'admin') {
        return <>{children}</>;
    }

    return (
        <AdminContext.Provider value={value}>
            {children}
        </AdminContext.Provider>
    );
};
