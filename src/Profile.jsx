import React from 'react';

const Profile = ({ user }) => {
  return (
    <div className="profile-content">
      <h2>Profile</h2>
      <div className="profile-details">
        <div className="profile-image-section">
          <img
            src={user?.profilePic || 'https://i.pravatar.cc/150?img=12'}
            alt="Profile"
            className="profile-large-img"
          />
        </div>
        <div>
          <p><strong>Name:</strong> {user?.name || 'Officer'}</p>
          <p><strong>Role:</strong> {user?.role || 'Police Officer'}</p>
          <p><strong>Email:</strong> {user?.email || 'not-set@example.com'}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
