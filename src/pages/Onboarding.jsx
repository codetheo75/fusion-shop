import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import './Onboarding.css';

const Onboarding = () => {
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        bio: '',
        favoriteCategories: [],
        avatar: null
    });

    const categories = ['Electronics', 'Fashion', 'Sports', 'Home'];

    const steps = [
        {
            title: 'Welcome to FusionShop! 🎉',
            subtitle: 'Let\'s personalize your shopping experience'
        },
        {
            title: 'Tell us about yourself',
            subtitle: 'Help us get to know you better'
        },
        {
            title: 'What interests you?',
            subtitle: 'Select your favorite shopping categories'
        },
        {
            title: 'You\'re all set! 🚀',
            subtitle: 'Start exploring amazing products'
        }
    ];

    const handleCategoryToggle = (category) => {
        setFormData(prev => ({
            ...prev,
            favoriteCategories: prev.favoriteCategories.includes(category)
                ? prev.favoriteCategories.filter(c => c !== category)
                : [...prev.favoriteCategories, category]
        }));
    };

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            // Complete onboarding
            updateUser({
                ...formData,
                hasCompletedOnboarding: true
            });
            navigate('/shop');
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleSkip = () => {
        updateUser({ hasCompletedOnboarding: true });
        navigate('/shop');
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className="onboarding-welcome">
                        <div className="onboarding-icon">🛍️</div>
                        <p className="onboarding-description">
                            We're excited to have you here! Let's take a moment to customize your experience.
                            This will only take a minute.
                        </p>
                    </div>
                );

            case 1:
                return (
                    <div className="onboarding-form">
                        <div className="avatar-upload">
                            <div className="avatar-preview">
                                {formData.avatar ? (
                                    <img src={formData.avatar} alt="Avatar" />
                                ) : (
                                    <div className="avatar-placeholder">
                                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                )}
                            </div>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                    // In real app, this would open file picker
                                    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&size=200&background=8257e5&color=fff`;
                                    setFormData(prev => ({ ...prev, avatar: avatarUrl }));
                                }}
                            >
                                Generate Avatar
                            </Button>
                        </div>

                        <Input
                            label="Bio (Optional)"
                            type="text"
                            value={formData.bio}
                            onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                            placeholder="Tell us a bit about yourself..."
                        />
                    </div>
                );

            case 2:
                return (
                    <div className="onboarding-categories">
                        <p className="onboarding-description">
                            Select one or more categories you're interested in:
                        </p>
                        <div className="category-grid">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className={`category-card ${formData.favoriteCategories.includes(category) ? 'selected' : ''}`}
                                    onClick={() => handleCategoryToggle(category)}
                                >
                                    <span className="category-name">{category}</span>
                                    {formData.favoriteCategories.includes(category) && (
                                        <span className="category-check">✓</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                );

            case 3:
                return (
                    <div className="onboarding-complete">
                        <div className="onboarding-success-icon">✓</div>
                        <p className="onboarding-description">
                            Your profile is ready! You can now explore our collection of amazing products.
                        </p>
                        <div className="onboarding-summary">
                            <div className="summary-item">
                                <strong>Favorite Categories:</strong>
                                <span>{formData.favoriteCategories.join(', ') || 'All'}</span>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="onboarding-container">
            <div className="onboarding-card animate-scaleIn">
                {/* Progress Bar */}
                <div className="onboarding-progress">
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                        />
                    </div>
                    <span className="progress-text">
                        Step {currentStep + 1} of {steps.length}
                    </span>
                </div>

                {/* Header */}
                <div className="onboarding-header">
                    <h1 className="onboarding-title">{steps[currentStep].title}</h1>
                    <p className="onboarding-subtitle">{steps[currentStep].subtitle}</p>
                </div>

                {/* Content */}
                <div className="onboarding-content">
                    {renderStepContent()}
                </div>

                {/* Actions */}
                <div className="onboarding-actions">
                    {currentStep > 0 && currentStep < steps.length - 1 && (
                        <Button variant="ghost" onClick={handleBack}>
                            Back
                        </Button>
                    )}

                    {currentStep < steps.length - 1 && (
                        <Button variant="ghost" onClick={handleSkip}>
                            Skip
                        </Button>
                    )}

                    <Button
                        variant="primary"
                        onClick={handleNext}
                        className="ml-auto"
                    >
                        {currentStep === steps.length - 1 ? 'Start Shopping' : 'Continue'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
