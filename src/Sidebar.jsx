import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ user, isOpen, currentPath, onLogout }) => {
  const menuItems = [
    { path: '/dashboard', icon: 'fas fa-home', label: 'Home' },
    { path: '/dashboard/tracking', icon: 'fas fa-search', label: 'Tracking Reports' },
    { path: '/dashboard/cases', icon: 'fas fa-check-circle', label: 'Cases Resolved' },
    { path: '/dashboard/profile', icon: 'fas fa-user', label: 'Profile' },
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h2>Police Reports</h2>
        <p>Management System</p>
      </div>
      
      <div className="sidebar-menu">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path} 
                className={currentPath === item.path ? 'active' : ''}
              >
                <i className={item.icon}></i> 
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="profile-section">
        <img src={user?.profilePic || 'https://i.pravatar.cc/150?img=12'} alt="Profile" className="profile-img" />
        <div className="profile-name">{user?.name || 'Officer'}</div>
        <div className="profile-role">{user?.role || 'Police Officer'}</div>
        <button onClick={onLogout} className="btn logout-btn">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;