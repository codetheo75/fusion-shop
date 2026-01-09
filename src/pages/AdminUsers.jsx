import { useState, useEffect } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import AdminNav from '../components/AdminNav';
import Button from '../components/Button';
import './AdminUsers.css';

const AdminUsers = () => {
    const { getAllUsers, updateUserRole, deleteUser } = useAdmin();
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('All');

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = () => {
        const allUsers = getAllUsers();
        setUsers(allUsers);
    };

    const handleRoleChange = (userId, newRole) => {
        updateUserRole(userId, newRole);
        loadUsers();
    };

    const handleDelete = (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            deleteUser(userId);
            loadUsers();
        }
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch =
            u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'All' || u.role === roleFilter.toLowerCase();
        return matchesSearch && matchesRole;
    });

    const roles = ['All', 'Customer', 'Vendor', 'Admin'];

    return (
        <div className="admin-layout">
            <AdminNav />
            <div className="admin-content">
                <div className="admin-users">
                    <div className="users-header">
                        <h1>User Management</h1>
                        <div className="header-controls">
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                            <select
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                className="role-select"
                            >
                                {roles.map(role => (
                                    <option key={role} value={role}>{role}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="users-table-container">
                        <div className="users-table">
                            <div className="table-header">
                                <div>User</div>
                                <div>Email</div>
                                <div>Role</div>
                                <div>Joined</div>
                                <div>Actions</div>
                            </div>
                            {filteredUsers.map(user => (
                                <div key={user.id} className="table-row">
                                    <div className="user-cell">
                                        <div className="user-avatar">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span>{user.name}</span>
                                    </div>
                                    <div>{user.email}</div>
                                    <div>
                                        <select
                                            value={user.role}
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                            className="role-select-inline"
                                        >
                                            <option value="customer">Customer</option>
                                            <option value="vendor">Vendor</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </div>
                                    <div>{new Date(user.createdAt).toLocaleDateString()}</div>
                                    <div>
                                        <Button
                                            size="sm"
                                            variant="danger"
                                            onClick={() => handleDelete(user.id)}
                                            disabled={user.role === 'admin'}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredUsers.length === 0 && (
                            <div className="no-results">No users found</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUsers;
