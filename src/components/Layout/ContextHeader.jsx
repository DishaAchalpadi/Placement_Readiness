import React from 'react';

const ContextHeader = ({ title, description }) => {
    return (
        <div style={{
            padding: 'var(--space-md) var(--space-md)',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-bg)'
        }}>
            <h1 style={{
                maxWidth: '720px',
                marginBottom: '8px',
                fontSize: '2rem'
            }}>
                {title}
            </h1>
            <p style={{
                color: 'var(--color-text-secondary)',
                marginBottom: 0,
                fontSize: '1.125rem',
                maxWidth: '720px'
            }}>
                {description}
            </p>
        </div>
    );
};

export default ContextHeader;
