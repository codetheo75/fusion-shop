import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import productsData from '../data/products.json';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const product = productsData.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="product-detail-container">
                    <div className="not-found">Product not found</div>
                </div>
            </>
        );
    }

    const handleAddToCart = () => {
        addToCart(product);
        navigate('/cart');
    };

    return (
        <>
            <Navbar />
            <div className="product-detail-container">
                <button className="back-button" onClick={() => navigate('/shop')}>
                    ← Back to Shop
                </button>

                <div className="product-detail-grid">
                    <div className="product-detail-image">
                        <img src={product.image} alt={product.name} />
                    </div>

                    <div className="product-detail-info">
                        <div className="product-detail-category">{product.category}</div>
                        <h1 className="product-detail-title">{product.name}</h1>

                        <div className="product-detail-rating">
                            <span className="rating-stars">
                                {'⭐'.repeat(Math.floor(product.rating))}
                            </span>
                            <span className="rating-value">{product.rating}</span>
                            <span className="rating-reviews">({product.reviews} reviews)</span>
                        </div>

                        <div className="product-detail-price">
                            ${product.price.toFixed(2)}
                        </div>

                        <p className="product-detail-description">{product.description}</p>

                        {product.features && (
                            <div className="product-features">
                                <h3>Key Features:</h3>
                                <ul className="features-list">
                                    {product.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="product-actions">
                            <Button
                                variant="primary"
                                size="lg"
                                fullWidth
                                onClick={handleAddToCart}
                            >
                                Add to Cart
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductDetail;
