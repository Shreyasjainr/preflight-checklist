import React, { useState } from 'react';
import './ChecklistDetail.css';
import { updateCheckItem, updateChecklist } from '../services/api';

const ChecklistDetail = ({ checklist, onUpdate, onEdit, onDelete, onClose }) => {
  const [checkItems, setCheckItems] = useState(checklist.checks || []);
  const [updating, setUpdating] = useState(false);

  const handleStatusChange = async (checkId, newStatus) => {
    const updatedChecks = checkItems.map(check =>
      check.id === checkId ? { ...check, status: newStatus } : check
    );
    
    setCheckItems(updatedChecks);
    setUpdating(true);
    
    try {
      await updateCheckItem(checklist.id, checkId, { status: newStatus });
      onUpdate(checklist.id, { ...checklist, checks: updatedChecks });
    } catch (error) {
      console.error('Error updating check item:', error);
      // Revert on error
      setCheckItems(checkItems);
    } finally {
      setUpdating(false);
    }
  };

  const handleCommentChange = async (checkId, comment) => {
    const updatedChecks = checkItems.map(check =>
      check.id === checkId ? { ...check, comment } : check
    );
    
    setCheckItems(updatedChecks);
    
    try {
      await updateCheckItem(checklist.id, checkId, { comment });
      onUpdate(checklist.id, { ...checklist, checks: updatedChecks });
    } catch (error) {
      console.error('Error updating check item:', error);
      setCheckItems(checkItems);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#27ae60';
      case 'pending':
        return '#f39c12';
      case 'failed':
        return '#e74c3c';
      default:
        return '#95a5a6';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    return timeString;
  };

  const completedCount = checkItems.filter(c => c.status === 'completed').length;
  const totalCount = checkItems.length;

  return (
    <div className="checklist-detail">
      <div className="detail-header">
        <div>
          <h2>Preflight Checklist</h2>
          <div className="flight-info-header">
            <span className="flight-number">{checklist.flightNumber}</span>
            <span className="flight-date">{formatDate(checklist.date)}</span>
          </div>
        </div>
        <div className="detail-actions">
          <button className="action-btn edit-btn" onClick={onEdit}>
            Edit
          </button>
          <button
            className="action-btn delete-btn"
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this checklist?')) {
                onDelete();
              }
            }}
          >
            Delete
          </button>
          <button className="action-btn close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>

      <div className="flight-information">
        <h3>Flight Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <label>Filed By:</label>
            <span>{checklist.filedBy || 'N/A'}</span>
          </div>
          <div className="info-item">
            <label>Filing Time:</label>
            <span>{formatTime(checklist.filingTime)}</span>
          </div>
          <div className="info-item">
            <label>Departure Location:</label>
            <span>{checklist.departureLocation || 'N/A'}</span>
          </div>
          <div className="info-item">
            <label>Departure Time:</label>
            <span>{formatTime(checklist.departureTime)}</span>
          </div>
          <div className="info-item">
            <label>Arrival Location:</label>
            <span>{checklist.arrivalLocation || 'N/A'}</span>
          </div>
          <div className="info-item">
            <label>Est. Arrival Time:</label>
            <span>{formatTime(checklist.estimatedArrivalTime)}</span>
          </div>
        </div>
      </div>

      <div className="preflight-checks">
        <div className="checks-header">
          <h3>Preflight Checks</h3>
          <div className="progress-indicator">
            <span className="progress-text">
              {completedCount} / {totalCount} completed
            </span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(completedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="checks-table">
          <div className="table-header">
            <div className="col-checks">CHECKS</div>
            <div className="col-status">STATUS</div>
            <div className="col-comments">COMMENT(S)</div>
          </div>

          {checkItems.map((check) => (
            <div key={check.id} className="table-row">
              <div className="col-checks">
                {check.id}. {check.name}
              </div>
              <div className="col-status">
                <select
                  value={check.status}
                  onChange={(e) => handleStatusChange(check.id, e.target.value)}
                  className="status-select"
                  style={{ borderColor: getStatusColor(check.status) }}
                  disabled={updating}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div className="col-comments">
                <input
                  type="text"
                  value={check.comment || ''}
                  onChange={(e) => handleCommentChange(check.id, e.target.value)}
                  placeholder="Add comment..."
                  className="comment-input"
                  disabled={updating}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChecklistDetail;

