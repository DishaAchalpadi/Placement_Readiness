import React from 'react';

const TopBar = ({ project = "Project Name", step = 1, totalSteps = 5, status = "In Progress" }) => {
  return (
    <div style={{
      height: 'var(--header-height)',
      borderBottom: '1px solid var(--color-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 var(--space-md)',
      backgroundColor: 'var(--color-surface)'
    }}>
      <div style={{ fontWeight: 600, fontSize: '1.25rem' }}>{project}</div>
      
      <div style={{ 
        color: 'var(--color-text-secondary)',
        fontSize: '0.875rem' 
      }}>
        Step {step} / {totalSteps}
      </div>

      <div style={{
        padding: '4px 12px',
        borderRadius: '16px',
        backgroundColor: '#e3f2fd',
        color: '#1565c0',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }}>
        {status}
      </div>
    </div>
  );
};

export default TopBar;
