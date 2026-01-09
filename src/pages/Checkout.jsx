import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Input from '../components/Input';
import './Checkout.css';

const Checkout = () => {
    const navigate = useNavigate();
    const { cart, getCartTotal, clearCart } = useCart();
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        // Shipping
        fullName: '',
        email: '',
        address: '',
        city: '',
        zipCode: '',
        country: '',
        // Payment
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: ''
    });
    const [orderPlaced, setOrderPlaced] = useState(false);

    const steps = ['Shipping', 'Payment', 'Review'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            // Place order
            setOrderPlaced(true);
            setTimeout(() => {
                clearCart();
                navigate('/shop');
            }, 3000);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    if (cart.length === 0 && !orderPlaced) {
        navigate('/cart');
        return null;
    }

    if (orderPlaced) {
        return (
            <>
                <Navbar />
                <div className="checkout-container">
                    <div className="order-success">
                        <div className="success-icon">✓</div>
                        <h1>Order Placed Successfully!</h1>
                        <p>Thank you for your purchase. You'll receive a confirmation email shortly.</p>
                        <p className="redirect-message">Redirecting to shop...</p>
                    </div>
                </div>
            </>
        );
    }

    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const shipping = 10;
    const total = subtotal + tax + shipping;

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className="checkout-form">
                        <h2>Shipping Information</h2>
                        <Input
                            label="Full Name"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                        <div className="form-row">
                            <Input
                                label="City"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="ZIP Code"
                                name="zipCode"
                                value={formData.zipCode}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <Input
                            label="Country"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            required
                        />
                    </div>
                );

            case 1:
                return (
                    <div className="checkout-form">
                        <h2>Payment Information</h2>
                        <Input
                            label="Card Number"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleChange}
                            placeholder="1234 5678 9012 3456"
                            required
                        />
                        <Input
                            label="Cardholder Name"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleChange}
                            required
                        />
                        <div className="form-row">
                            <Input
                                label="Expiry Date"
                                name="expiryDate"
                                value={formData.expiryDate}
                                onChange={handleChange}
                                placeholder="MM/YY"
                                required
                            />
                            <Input
                                label="CVV"
                                name="cvv"
                                value={formData.cvv}
                                onChange={handleChange}
                                placeholder="123"
                                required
                            />
                        </div>
                    </div>
                );

            case 2:
                return (
                    <div className="checkout-review">
                        <h2>Review Your Order</h2>

                        <div className="review-section">
                            <h3>Shipping To:</h3>
                            <p>{formData.fullName}</p>
                            <p>{formData.address}</p>
                            <p>{formData.city}, {formData.zipCode}</p>
                            <p>{formData.country}</p>
                        </div>

                        <div className="review-section">
                            <h3>Items ({cart.length}):</h3>
                            {cart.map(item => (
                                <div key={item.id} className="review-item">
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <>
            <Navbar />
            <div className="checkout-container">
                <div className="checkout-content">
                    <div className="checkout-main">
                        <div className="checkout-steps">
                            {steps.map((step, index) => (
                                <div
                                    key={step}
                                    className={`step ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                                >
                                    <div className="step-number">{index + 1}</div>
                                    <div className="step-label">{step}</div>
                                </div>
                            ))}
                        </div>

                        {renderStepContent()}

                        <div className="checkout-actions">
                            {currentStep > 0 && (
                                <Button variant="ghost" onClick={handleBack}>
                                    Back
                                </Button>
                            )}
                            <Button
                                variant="primary"
                                onClick={handleNext}
                                className="ml-auto"
                            >
                                {currentStep === steps.length - 1 ? 'Place Order' : 'Continue'}
                            </Button>
                        </div>
                    </div>

                    <div className="checkout-summary">
                        <h2>Order Summary</h2>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>${shipping.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Checkout;
