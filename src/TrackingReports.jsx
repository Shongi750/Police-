// components/TrackingReports.js
import React, { useState } from 'react';

const TrackingReports = () => {
  const [caseId, setCaseId] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);

  const handleTrackCase = (e) => {
    e.preventDefault();
    // In a real app, this would fetch data from an API
    const mockResults = {
      'PR-2023-0876': {
        id: 'PR-2023-0876',
        type: 'Theft',
        date: 'Oct 12, 2023',
        location: 'Downtown',
        status: 'Resolved',
        description: 'Report of stolen vehicle from parking lot',
        officer: 'James Wilson',
        updates: [
          { date: 'Oct 12, 2023', note: 'Report filed', status: 'Open' },
          { date: 'Oct 13, 2023', note: 'Evidence collected', status: 'In Progress' },
          { date: 'Oct 15, 2023', note: 'Suspect identified', status: 'In Progress' },
          { date: 'Oct 18, 2023', note: 'Case resolved, property recovered', status: 'Resolved' },
        ]
      },
      'PR-2023-0877': {
        id: 'PR-2023-0877',
        type: 'Burglary',
        date: 'Oct 13, 2023',
        location: 'West District',
        status: 'In Progress',
        description: 'Residential break-in reported',
        officer: 'Sarah Johnson',
        updates: [
          { date: 'Oct 13, 2023', note: 'Report filed', status: 'Open' },
          { date: 'Oct 14, 2023', note: 'Forensics team dispatched', status: 'In Progress' },
          { date: 'Oct 16, 2023', note: 'Security footage reviewed', status: 'In Progress' },
        ]
      }
    };

    const result = mockResults[caseId];
    if (result) {
      setTrackingResult(result);
    } else {
      setTrackingResult({ error: 'Case not found. Please check the Case ID and try again.' });
    }
  };

  return (
    <div className="tracking-page">
      <div className="card">
        <div className="card-header">
          <h3>Track a Report</h3>
        </div>
        <div style={{ padding: '20px 0' }}>
          <form onSubmit={handleTrackCase}>
            <div className="form-group">
              <label htmlFor="case-id">Case ID</label>
              <input 
                type="text" 
                id="case-id" 
                className="form-control" 
                placeholder="Enter Case ID (e.g., PR-2023-0876)"
                value={caseId}
                onChange={(e) => setCaseId(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn">Track Case</button>
          </form>
        </div>
      </div>

      {trackingResult && (
        <div className="card" style={{ marginTop: '20px' }}>
          <div className="card-header">
            <h3>Case Details</h3>
          </div>
          <div style={{ padding: '20px' }}>
            {trackingResult.error ? (
              <p className="error-message">{trackingResult.error}</p>
            ) : (
              <>
                <div className="case-info">
                  <div className="info-row">
                    <span className="info-label">Case ID:</span>
                    <span className="info-value">#{trackingResult.id}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Type:</span>
                    <span className="info-value">{trackingResult.type}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Date Reported:</span>
                    <span className="info-value">{trackingResult.date}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Location:</span>
                    <span className="info-value">{trackingResult.location}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Status:</span>
                    <span className={`status ${trackingResult.status.toLowerCase().replace(' ', '-')}`}>
                      {trackingResult.status}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Assigned Officer:</span>
                    <span className="info-value">{trackingResult.officer}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Description:</span>
                    <span className="info-value">{trackingResult.description}</span>
                  </div>
                </div>

                <h4 style={{ marginTop: '20px', marginBottom: '15px' }}>Case Updates</h4>
                <div className="case-updates">
                  {trackingResult.updates.map((update, index) => (
                    <div key={index} className="update-item">
                      <div className="update-date">{update.date}</div>
                      <div className="update-content">
                        <div className="update-note">{update.note}</div>
                        <span className={`status ${update.status.toLowerCase().replace(' ', '-')}`}>
                          {update.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackingReports;