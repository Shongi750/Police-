import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Home from './Home';
import TrackingReports from './TrackingReports';
import CasesResolved from './CasesResolved';
import Profile from './Profile';

const Dashboard = ({ user, onLogout }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="container">
      <Sidebar 
        user={user} 
        isOpen={sidebarOpen} 
        currentPath={location.pathname} 
        onLogout={onLogout}
      />
      <div className="main-content">
        <Header 
          user={user} 
          onToggleSidebar={toggleSidebar} 
          onLogout={onLogout}
        />
        <div className="content-area">
          <Routes>
            <Route index element={<Home />} />
            <Route path="tracking" element={<TrackingReports />} />
            <Route path="cases" element={<CasesResolved />} />
            <Route path="profile" element={<Profile user={user} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;