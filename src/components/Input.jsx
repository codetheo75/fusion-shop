import { forwardRef } from 'react';
import './Input.css';

const Input = forwardRef(({
    label,
    error,
    type = 'text',
    id,
    required = false,
    placeholder,
    className = '',
    ...props
}, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`input-wrapper ${className}`}>
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                    {required && <span className="input-required">*</span>}
                </label>
            )}
            <input
                ref={ref}
                id={inputId}
                type={type}
                placeholder={placeholder}
                className={`input ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && <span className="input-error-message">{error}</span>}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
