import React from 'react';

const Button = ({ children, variant = 'primary', className = "", ...props }) => {
    const baseStyles = "inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-primary text-white hover:bg-indigo-700 focus:ring-indigo-500",
        secondary: "bg-indigo-50 text-primary hover:bg-indigo-100 focus:ring-indigo-200",
        outline: "border border-gray-200 bg-transparent hover:bg-gray-50 text-gray-700 focus:ring-gray-200",
        ghost: "bg-transparent hover:bg-gray-100 text-gray-600 focus:ring-gray-100",
    };

    const variantStyle = variants[variant] || variants.primary;

    return (
        <button
            className={`${baseStyles} ${variantStyle} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
