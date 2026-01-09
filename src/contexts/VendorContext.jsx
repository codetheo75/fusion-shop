import { createContext, useContext, useState, useEffect } from 'react';

const VendorContext = createContext(null);

export const useVendor = () => {
    const context = useContext(VendorContext);
    if (!context) {
        throw new Error('useVendor must be used within a VendorProvider');
    }
    return context;
};

export const VendorProvider = ({ children }) => {
    const [vendorProducts, setVendorProducts] = useState([]);
    const [vendorOrders, setVendorOrders] = useState([]);

    useEffect(() => {
        // Load vendor products from localStorage
        const stored = localStorage.getItem('vendorProducts');
        if (stored) {
            try {
                setVendorProducts(JSON.parse(stored));
            } catch (error) {
                console.error('Error parsing vendor products:', error);
            }
        }
    }, []);

    useEffect(() => {
        // Save vendor products to localStorage
        localStorage.setItem('vendorProducts', JSON.stringify(vendorProducts));
    }, [vendorProducts]);

    const addProduct = (product, vendorId) => {
        const newProduct = {
            ...product,
            id: Date.now(),
            vendorId,
            createdAt: new Date().toISOString()
        };
        setVendorProducts(prev => [...prev, newProduct]);
        return newProduct;
    };

    const updateProduct = (productId, updates) => {
        setVendorProducts(prev =>
            prev.map(p => (p.id === productId ? { ...p, ...updates } : p))
        );
    };

    const deleteProduct = (productId) => {
        setVendorProducts(prev => prev.filter(p => p.id !== productId));
    };

    const getVendorProducts = (vendorId) => {
        return vendorProducts.filter(p => p.vendorId === vendorId);
    };

    const value = {
        vendorProducts,
        vendorOrders,
        addProduct,
        updateProduct,
        deleteProduct,
        getVendorProducts
    };

    return (
        <VendorContext.Provider value={value}>
            {children}
        </VendorContext.Provider>
    );
};
