import React from 'react';
import TopBar from './TopBar';
import ContextHeader from './ContextHeader';
import ProofFooter from './ProofFooter';

const MainLayout = ({ children, projectVal, stepVal, totalStepsVal, statusVal, titleVal, descriptionVal }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <TopBar
                project={projectVal}
                step={stepVal}
                totalSteps={totalStepsVal}
                status={statusVal}
            />

            <ContextHeader
                title={titleVal}
                description={descriptionVal}
            />

            <main style={{
                flex: 1,
                padding: 'var(--space-lg) var(--space-md)',
                maxWidth: 'var(--layout-max-width)',
                margin: '0 auto',
                width: '100%',
                display: 'flex',
                gap: 'var(--space-lg)',
                marginBottom: '60px' /* Space for footer */
            }}>
                {children}
            </main>

            <ProofFooter />
        </div>
    );
};

export default MainLayout;
