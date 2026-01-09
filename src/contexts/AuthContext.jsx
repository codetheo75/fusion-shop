import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Create default admin account if it doesn't exist
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const adminExists = users.some(u => u.role === 'admin');

        if (!adminExists) {
            const adminUser = {
                id: 'admin-001',
                email: 'admin@fusionshop.com',
                password: 'admin123',
                name: 'Admin User',
                role: 'admin',
                createdAt: new Date().toISOString(),
                hasCompletedOnboarding: true
            };
            users.push(adminUser);
            localStorage.setItem('users', JSON.stringify(users));
        }

        // Check for existing user session
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error('Error parsing stored user:', error);
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);

    const signup = async (email, password, name, role = 'customer') => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Check if user already exists
            const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
            if (existingUsers.some(u => u.email === email)) {
                throw new Error('User with this email already exists');
            }

            const newUser = {
                id: Date.now().toString(),
                email,
                name: name || email.split('@')[0],
                role, // 'customer' or 'vendor'
                createdAt: new Date().toISOString(),
                hasCompletedOnboarding: false
            };

            // Store user credentials (in real app, this would be handled by backend)
            existingUsers.push({ ...newUser, password });
            localStorage.setItem('users', JSON.stringify(existingUsers));

            // Set current user (without password)
            const { password: _, ...userWithoutPassword } = newUser;
            setUser(userWithoutPassword);
            localStorage.setItem('user', JSON.stringify(userWithoutPassword));

            return userWithoutPassword;
        } catch (error) {
            throw error;
        }
    };

    const login = async (email, password) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
            const foundUser = existingUsers.find(u => u.email === email && u.password === password);

            if (!foundUser) {
                throw new Error('Invalid email or password');
            }

            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('user', JSON.stringify(userWithoutPassword));

            return userWithoutPassword;
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    const updateUser = (updates) => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));

        // Update in users list
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = existingUsers.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            existingUsers[userIndex] = { ...existingUsers[userIndex], ...updates };
            localStorage.setItem('users', JSON.stringify(existingUsers));
        }
    };

    const resetPassword = async (email) => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
            const foundUser = existingUsers.find(u => u.email === email);

            if (!foundUser) {
                throw new Error('No user found with this email');
            }

            // In a real app, this would send a reset email
            return { success: true, message: 'Password reset email sent' };
        } catch (error) {
            throw error;
        }
    };

    const value = {
        user,
        loading,
        signup,
        login,
        logout,
        updateUser,
        resetPassword
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
