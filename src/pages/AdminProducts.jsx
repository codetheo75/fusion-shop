import { useState, useEffect } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import AdminNav from '../components/AdminNav';
import Button from '../components/Button';
import './AdminProducts.css';

const AdminProducts = () => {
    const { getAllProducts, deleteProduct } = useAdmin();
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = () => {
        const allProducts = getAllProducts();
        setProducts(allProducts);
    };

    const handleDeleteProduct = (productId) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(productId);
            loadProducts();
        }
    };

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    const categories = ['All', 'Electronics', 'Fashion', 'Sports', 'Home'];

    return (
        <div className="admin-layout">
            <AdminNav />
            <div className="admin-content">
                <div className="admin-products">
                    <div className="products-header">
                        <h1>Product Management</h1>
                        <div className="header-controls">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                            <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="category-select"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="admin-product-card">
                                <img src={product.image} alt={product.name} className="product-image" />
                                <div className="product-content">
                                    <div className="product-header">
                                        <h3>{product.name}</h3>
                                        <span className="category-badge">{product.category}</span>
                                    </div>
                                    <p className="product-vendor">Vendor: {product.vendorName || 'Platform'}</p>
                                    <p className="product-price">${product.price?.toFixed(2)}</p>
                                    <div className="product-actions">
                                        <Button
                                            size="sm"
                                            variant="danger"
                                            onClick={() => handleDeleteProduct(product.id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="no-results">
                            No products found
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminProducts;
