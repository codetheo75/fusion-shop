import { useCart } from '../contexts/CartContext';
import Button from './Button';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <div className="product-card hover-lift">
            <div className="product-image-wrapper">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />
                <div className="product-overlay">
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={handleAddToCart}
                    >
                        Add to Cart
                    </Button>
                </div>
            </div>

            <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>

                <div className="product-rating">
                    <span className="rating-stars">{'⭐'.repeat(Math.floor(product.rating))}</span>
                    <span className="rating-text">({product.reviews})</span>
                </div>

                <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
