import React from 'react';
import './ChecklistList.css';

const ChecklistList = ({
  checklists,
  selectedChecklist,
  onSelectChecklist,
  onEditChecklist,
  onDeleteChecklist,
  onNewChecklist,
}) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  return (
    <div className="checklist-list">
      <button className="new-checklist-btn" onClick={onNewChecklist}>
        + New Checklist
      </button>

      <div className="checklists-container">
        {checklists.length === 0 ? (
          <div className="empty-state">
            <p>No checklists yet.</p>
            <p>Create your first checklist!</p>
          </div>
        ) : (
          checklists.map((checklist) => (
            <div
              key={checklist.id}
              className={`checklist-item ${
                selectedChecklist?.id === checklist.id ? 'selected' : ''
              }`}
            >
              <div
                className="checklist-item-content"
                onClick={() => onSelectChecklist(checklist)}
              >
                <div className="checklist-item-header">
                  <h3>{checklist.flightNumber || 'Unnamed Flight'}</h3>
                  <span className="checklist-date">{formatDate(checklist.date)}</span>
                </div>
                <div className="checklist-item-info">
                  <span className="info-item">
                    <strong>From:</strong> {checklist.departureLocation || 'N/A'}
                  </span>
                  <span className="info-item">
                    <strong>To:</strong> {checklist.arrivalLocation || 'N/A'}
                  </span>
                </div>
                <div className="checklist-progress">
                  {checklist.checks && (
                    <span>
                      {checklist.checks.filter(c => c.status === 'completed').length} / {checklist.checks.length} completed
                    </span>
                  )}
                </div>
              </div>
              <div className="checklist-item-actions">
                <button
                  className="action-btn edit-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditChecklist(checklist);
                  }}
                  title="Edit"
                >
                  Edit
                </button>
                <button
                  className="action-btn delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Are you sure you want to delete this checklist?')) {
                      onDeleteChecklist(checklist.id);
                    }
                  }}
                  title="Delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ChecklistList;

