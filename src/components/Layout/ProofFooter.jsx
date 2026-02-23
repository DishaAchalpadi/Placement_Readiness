import React, { useState } from 'react';

const ProofFooter = () => {
    const [checks, setChecks] = useState({
        uiBuilt: false,
        logicWorking: false,
        testPassed: false,
        deployed: false
    });

    const terms = {
        uiBuilt: "UI Built",
        logicWorking: "Logic Working",
        testPassed: "Test Passed",
        deployed: "Deployed"
    };

    const toggleCheck = (key) => {
        setChecks(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            borderTop: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-surface)',
            padding: 'var(--space-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-lg)',
            zIndex: 100
        }}>
            {Object.entries(terms).map(([key, label]) => (
                <label key={key} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-xs)',
                    cursor: 'pointer',
                    userSelect: 'none'
                }}>
                    <input
                        type="checkbox"
                        checked={checks[key]}
                        onChange={() => toggleCheck(key)}
                        style={{
                            accentColor: 'var(--color-accent)',
                            width: '18px',
                            height: '18px',
                            cursor: 'pointer'
                        }}
                    />
                    <span style={{
                        fontWeight: 500,
                        textDecoration: checks[key] ? 'line-through' : 'none',
                        color: checks[key] ? 'var(--color-text-secondary)' : 'var(--color-text-primary)'
                    }}>
                        {label}
                    </span>
                </label>
            ))}
        </div>
    );
};

export default ProofFooter;
