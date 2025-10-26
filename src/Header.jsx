import React from 'react';
import { useLocation } from 'react-router-dom';

const Header = ({ user, onToggleSidebar, onLogout }) => {
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard' || path === '/dashboard/') return 'Dashboard';
    if (path.includes('/tracking')) return 'Tracking Reports';
    if (path.includes('/cases')) return 'Cases Resolved';
    if (path.includes('/profile')) return 'Profile';
    return 'Dashboard';
  };

  return (
    <div className="header">
      <div className="header-left">
        <button className="sidebar-toggle" onClick={onToggleSidebar}>
          <i className="fas fa-bars"></i>
        </button>
        <h1>{getPageTitle()}</h1>
      </div>
      <div className="user-info">
        <span>{user?.name || 'Officer'}</span>
        <img src={user?.profilePic || 'https://i.pravatar.cc/150?img=12'} alt="Profile" />
        <button onClick={onLogout} className="btn">Logout</button>
      </div>
    </div>
  );
};

export default Header;