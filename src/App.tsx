import React from 'react';
import LiveTicker from './components/LiveTicker';
import TAMRadar from './components/TAMRadar';
import CPGVisualizer from './components/CPGVisualizer';
import IntelligenceFeed from './components/IntelligenceFeed';
import DashboardLayout from './components/DashboardLayout';

const App: React.FC = () => {
    return (
        <DashboardLayout>
            <LiveTicker />
            <TAMRadar />
            <CPGVisualizer />
            <IntelligenceFeed />
        </DashboardLayout>
    );
};

export default App; // Main application component.