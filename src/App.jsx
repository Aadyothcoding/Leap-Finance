import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import FocusRoom from './pages/FocusRoom';
import Rewards from './pages/Rewards';

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Routes wrapped with Main Layout */}
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="schedule" element={<Schedule />} />
                    <Route path="rewards" element={<Rewards />} />
                </Route>

                {/* Fullscreen Routes (No Layout) */}
                <Route path="/focus" element={<FocusRoom />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
