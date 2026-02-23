import React from 'react';

const Card = ({ children, className = "", ...props }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`} {...props}>
        {children}
    </div>
);

const CardHeader = ({ children, className = "", ...props }) => (
    <div className={`p-6 pb-3 ${className}`} {...props}>
        {children}
    </div>
);

const CardTitle = ({ children, className = "", ...props }) => (
    <h3 className={`text-lg font-semibold text-gray-900 leading-tight ${className}`} {...props}>
        {children}
    </h3>
);

const CardDescription = ({ children, className = "", ...props }) => (
    <p className={`text-sm text-gray-500 mt-1 ${className}`} {...props}>
        {children}
    </p>
);

const CardContent = ({ children, className = "", ...props }) => (
    <div className={`p-6 pt-0 ${className}`} {...props}>
        {children}
    </div>
);

const CardFooter = ({ children, className = "", ...props }) => (
    <div className={`p-6 pt-0 flex items-center ${className}`} {...props}>
        {children}
    </div>
);

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
export default Card;
