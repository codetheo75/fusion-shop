import { useState, useEffect } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import AdminNav from '../components/AdminNav';
import Button from '../components/Button';
import './AdminVendors.css';

const AdminVendors = () => {
    const { getAllVendors, getVendorProducts, deleteUser, updateUserRole } = useAdmin();
    const [vendors, setVendors] = useState([]);
    const [selectedVendor, setSelectedVendor] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadVendors();
    }, []);

    const loadVendors = () => {
        const allVendors = getAllVendors();
        setVendors(allVendors);
    };

    const handleDeleteVendor = (vendorId) => {
        if (window.confirm('Are you sure you want to delete this vendor? This action cannot be undone.')) {
            deleteUser(vendorId);
            loadVendors();
            setSelectedVendor(null);
        }
    };

    const handleViewVendor = (vendor) => {
        const products = getVendorProducts(vendor.id);
        setSelectedVendor({ ...vendor, products });
    };

    const filteredVendors = vendors.filter(v =>
        v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="admin-layout">
            <AdminNav />
            <div className="admin-content">
                <div className="admin-vendors">
                    <div className="vendors-header">
                        <h1>Vendor Management</h1>
                        <input
                            type="text"
                            placeholder="Search vendors..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    <div className="vendors-content">
                        <div className="vendors-list">
                            <div className="vendors-table">
                                <div className="table-header">
                                    <div>Name</div>
                                    <div>Email</div>
                                    <div>Products</div>
                                    <div>Joined</div>
                                    <div>Actions</div>
                                </div>
                                {filteredVendors.map(vendor => {
                                    const productCount = getVendorProducts(vendor.id).length;
                                    return (
                                        <div key={vendor.id} className="table-row">
                                            <div className="vendor-name">
                                                <div className="vendor-avatar">
                                                    {vendor.name.charAt(0).toUpperCase()}
                                                </div>
                                                {vendor.name}
                                            </div>
                                            <div>{vendor.email}</div>
                                            <div>{productCount} products</div>
                                            <div>{new Date(vendor.createdAt).toLocaleDateString()}</div>
                                            <div className="action-buttons">
                                                <Button size="sm" onClick={() => handleViewVendor(vendor)}>
                                                    View
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="danger"
                                                    onClick={() => handleDeleteVendor(vendor.id)}
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {filteredVendors.length === 0 && (
                                <div className="no-results">
                                    No vendors found
                                </div>
                            )}
                        </div>

                        {selectedVendor && (
                            <div className="vendor-details">
                                <div className="details-header">
                                    <h2>{selectedVendor.name}</h2>
                                    <button onClick={() => setSelectedVendor(null)} className="close-btn">
                                        ×
                                    </button>
                                </div>

                                <div className="details-info">
                                    <p><strong>Email:</strong> {selectedVendor.email}</p>
                                    <p><strong>Joined:</strong> {new Date(selectedVendor.createdAt).toLocaleDateString()}</p>
                                    <p><strong>Total Products:</strong> {selectedVendor.products.length}</p>
                                </div>

                                <h3>Products</h3>
                                <div className="vendor-products">
                                    {selectedVendor.products.map(product => (
                                        <div key={product.id} className="product-item">
                                            <img src={product.image} alt={product.name} />
                                            <div>
                                                <h4>{product.name}</h4>
                                                <p>${product.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {selectedVendor.products.length === 0 && (
                                        <p className="no-products">No products yet</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminVendors;
