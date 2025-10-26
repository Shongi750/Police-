// components/CasesResolved.js
import React from 'react';

const CasesResolved = () => {
  const resolvedCases = [
    { id: 'PR-2023-0876', type: 'Theft', date: 'Oct 12, 2023', resolvedDate: 'Oct 18, 2023', officer: 'James Wilson' },
    { id: 'PR-2023-0854', type: 'Vandalism', date: 'Oct 5, 2023', resolvedDate: 'Oct 10, 2023', officer: 'Sarah Johnson' },
    { id: 'PR-2023-0821', type: 'Assault', date: 'Sep 28, 2023', resolvedDate: 'Oct 5, 2023', officer: 'Michael Brown' },
    { id: 'PR-2023-0798', type: 'Fraud', date: 'Sep 20, 2023', resolvedDate: 'Sep 30, 2023', officer: 'Emily Davis' },
    { id: 'PR-2023-0765', type: 'Burglary', date: 'Sep 15, 2023', resolvedDate: 'Sep 25, 2023', officer: 'Robert Wilson' },
  ];

  return (
    <div className="cases-page">
      <div className="card">
        <div className="card-header">
          <h3>Resolved Cases</h3>
          <div className="card-icon">
            <i className="fas fa-check-circle"></i>
          </div>
        </div>
        <div className="card-value">892</div>
        <div className="card-footer">Total cases resolved this year</div>
      </div>

      <div className="recent-reports" style={{ marginTop: '25px' }}>
        <h3>Recently Resolved Cases</h3>
        <table>
          <thead>
            <tr>
              <th>Case ID</th>
              <th>Type</th>
              <th>Date Reported</th>
              <th>Date Resolved</th>
              <th>Assigned Officer</th>
            </tr>
          </thead>
          <tbody>
            {resolvedCases.map((caseItem) => (
              <tr key={caseItem.id}>
                <td>#{caseItem.id}</td>
                <td>{caseItem.type}</td>
                <td>{caseItem.date}</td>
                <td>{caseItem.resolvedDate}</td>
                <td>{caseItem.officer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CasesResolved;