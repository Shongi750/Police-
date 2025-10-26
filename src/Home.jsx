import React from 'react';

const Home = () => {
  const recentReports = [
    { id: 'PR-2023-0876', type: 'Theft', date: 'Oct 12, 2023', location: 'Downtown', status: 'resolved' },
    { id: 'PR-2023-0877', type: 'Burglary', date: 'Oct 13, 2023', location: 'West District', status: 'in-progress' },
    { id: 'PR-2023-0878', type: 'Vandalism', date: 'Oct 14, 2023', location: 'North Park', status: 'open' },
    { id: 'PR-2023-0879', type: 'Assault', date: 'Oct 15, 2023', location: 'East Side', status: 'in-progress' },
    { id: 'PR-2023-0880', type: 'Fraud', date: 'Oct 16, 2023', location: 'Central Business', status: 'open' },
  ];

  const getStatusClass = (status) => {
    switch(status) {
      case 'resolved': return 'status resolved';
      case 'in-progress': return 'status in-progress';
      default: return 'status open';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'resolved': return 'Resolved';
      case 'in-progress': return 'In Progress';
      default: return 'Open';
    }
  };

  return (
    <div className="home-page">
      <div className="dashboard">
        <div className="card">
          <div className="card-header">
            <h3>Total Reports</h3>
            <div className="card-icon">
              <i className="fas fa-file-alt"></i>
            </div>
          </div>
          <div className="card-value">1,247</div>
          <div className="card-footer">+12% from last month</div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <h3>Cases Resolved</h3>
            <div className="card-icon">
              <i className="fas fa-check-circle"></i>
            </div>
          </div>
          <div className="card-value">892</div>
          <div className="card-footer">71.5% resolution rate</div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <h3>Pending Cases</h3>
            <div className="card-icon">
              <i className="fas fa-clock"></i>
            </div>
          </div>
          <div className="card-value">355</div>
          <div className="card-footer">-5% from last month</div>
        </div>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <i className="fas fa-shield-alt"></i>
          <h4>Crime Rate</h4>
          <p>12.4%</p>
        </div>
        <div className="stat-card">
          <i className="fas fa-user-clock"></i>
          <h4>Avg. Response Time</h4>
          <p>8.2 min</p>
        </div>
        <div className="stat-card">
          <i className="fas fa-users"></i>
          <h4>Active Officers</h4>
          <p>142</p>
        </div>
        <div className="stat-card">
          <i className="fas fa-map-marker-alt"></i>
          <h4>Districts Covered</h4>
          <p>18</p>
        </div>
      </div>
      
      <div className="recent-reports">
        <h3>Recent Reports</h3>
        <table>
          <thead>
            <tr>
              <th>Case ID</th>
              <th>Type</th>
              <th>Date</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentReports.map((report) => (
              <tr key={report.id}>
                <td>#{report.id}</td>
                <td>{report.type}</td>
                <td>{report.date}</td>
                <td>{report.location}</td>
                <td>
                  <span className={getStatusClass(report.status)}>
                    {getStatusText(report.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
