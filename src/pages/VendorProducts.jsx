import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useVendor } from '../contexts/VendorContext';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Input from '../components/Input';
import './VendorProducts.css';

const VendorProducts = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useAuth();
    const { getVendorProducts, addProduct, updateProduct, deleteProduct } = useVendor();

    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        category: 'Electronics',
        price: '',
        image: '',
        description: '',
        stock: '',
        features: ''
    });

    useEffect(() => {
        const vendorProducts = getVendorProducts(user?.id || '');
        setProducts(vendorProducts);
    }, [user, getVendorProducts]);

    useEffect(() => {
        // If editing, load product data
        if (id && products.length > 0) {
            const product = products.find(p => p.id === parseInt(id));
            if (product) {
                setEditingProduct(product);
                setFormData({
                    name: product.name,
                    category: product.category,
                    price: product.price.toString(),
                    image: product.image,
                    description: product.description,
                    stock: product.stock?.toString() || '',
                    features: product.features?.join(', ') || ''
                });
                setShowForm(true);
            }
        }
    }, [id, products]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const productData = {
            name: formData.name,
            category: formData.category,
            price: parseFloat(formData.price),
            image: formData.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
            description: formData.description,
            stock: parseInt(formData.stock) || 0,
            features: formData.features.split(',').map(f => f.trim()).filter(Boolean),
            vendorName: user?.name || 'Unknown Vendor',
            rating: 4.5,
            reviews: 0
        };

        if (editingProduct) {
            updateProduct(editingProduct.id, productData);
        } else {
            addProduct(productData, user?.id);
        }

        // Reset form
        setFormData({
            name: '',
            category: 'Electronics',
            price: '',
            image: '',
            description: '',
            stock: '',
            features: ''
        });
        setShowForm(false);
        setEditingProduct(null);

        // Refresh products
        const vendorProducts = getVendorProducts(user?.id || '');
        setProducts(vendorProducts);

        if (id) {
            navigate('/vendor/products');
        }
    };

    const handleDelete = (productId) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(productId);
            const vendorProducts = getVendorProducts(user?.id || '');
            setProducts(vendorProducts);
        }
    };

    const handleEdit = (product) => {
        navigate(`/vendor/products/${product.id}/edit`);
    };

    const categories = ['Electronics', 'Fashion', 'Sports', 'Home'];

    return (
        <>
            <Navbar />
            <div className="vendor-products-container">
                <div className="products-header">
                    <h1>My Products</h1>
                    <Button onClick={() => {
                        setShowForm(!showForm);
                        setEditingProduct(null);
                        setFormData({
                            name: '',
                            category: 'Electronics',
                            price: '',
                            image: '',
                            description: '',
                            stock: '',
                            features: ''
                        });
                    }}>
                        {showForm ? 'Cancel' : 'Add New Product'}
                    </Button>
                </div>

                {showForm && (
                    <div className="product-form-card">
                        <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                        <form onSubmit={handleSubmit} className="product-form">
                            <Input
                                label="Product Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <div className="form-row">
                                <div className="form-field">
                                    <label>Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="select-input"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <Input
                                    label="Price"
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="0.00"
                                    required
                                />
                            </div>

                            <Input
                                label="Image URL"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://..."
                            />

                            <div className="form-field">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="textarea-input"
                                    rows="4"
                                    required
                                />
                            </div>

                            <Input
                                label="Stock Quantity"
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="0"
                            />

                            <Input
                                label="Features (comma separated)"
                                name="features"
                                value={formData.features}
                                onChange={handleChange}
                                placeholder="Feature 1, Feature 2, Feature 3"
                            />

                            <div className="form-actions">
                                <Button type="submit" variant="primary" size="lg">
                                    {editingProduct ? 'Update Product' : 'Add Product'}
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="products-list">
                    {products.length === 0 ? (
                        <div className="no-products">
                            <p>No products yet. Add your first product to get started!</p>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {products.map(product => (
                                <div key={product.id} className="vendor-product-card">
                                    <img src={product.image} alt={product.name} className="product-img" />
                                    <div className="product-info">
                                        <h3>{product.name}</h3>
                                        <p className="product-category">{product.category}</p>
                                        <p className="product-price">${product.price.toFixed(2)}</p>
                                        <p className="product-stock">Stock: {product.stock || 0}</p>
                                    </div>
                                    <div className="product-actions">
                                        <Button variant="secondary" size="sm" onClick={() => handleEdit(product)}>
                                            Edit
                                        </Button>
                                        <Button variant="danger" size="sm" onClick={() => handleDelete(product.id)}>
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default VendorProducts;
