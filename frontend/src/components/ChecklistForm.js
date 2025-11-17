import React, { useState, useEffect } from 'react';
import './ChecklistForm.css';

const DEFAULT_CHECKS = [
  { id: 1, name: "Check Digital Sky for airspace clearance", status: "pending", comment: "" },
  { id: 2, name: "WINDY DATA- at 0m alt, at 100m alt", status: "pending", comment: "" },
  { id: 3, name: "Anemometer wind speed & Wind Direction", status: "pending", comment: "" },
  { id: 4, name: "Inform the GC to power up the aircraft", status: "pending", comment: "" },
  { id: 5, name: "Choose the respective mission", status: "pending", comment: "" },
  { id: 6, name: "Write and read the mission", status: "pending", comment: "" },
  { id: 7, name: "Reconfirm UAV heading and WP heading", status: "pending", comment: "" },
  { id: 8, name: "Check WP numbering & altitudes", status: "pending", comment: "" }
];

const ChecklistForm = ({ checklist, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    flightNumber: '',
    date: '',
    filedBy: '',
    filingTime: '',
    departureLocation: '',
    departureTime: '',
    arrivalLocation: '',
    estimatedArrivalTime: '',
    checks: [...DEFAULT_CHECKS]
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (checklist) {
      setFormData({
        flightNumber: checklist.flightNumber || '',
        date: checklist.date || '',
        filedBy: checklist.filedBy || '',
        filingTime: checklist.filingTime || '',
        departureLocation: checklist.departureLocation || '',
        departureTime: checklist.departureTime || '',
        arrivalLocation: checklist.arrivalLocation || '',
        estimatedArrivalTime: checklist.estimatedArrivalTime || '',
        checks: checklist.checks || [...DEFAULT_CHECKS]
      });
    }
  }, [checklist]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.flightNumber.trim()) newErrors.flightNumber = 'Flight number is required';
    if (!formData.date.trim()) newErrors.date = 'Date is required';
    if (!formData.filedBy.trim()) newErrors.filedBy = 'Filed by is required';
    if (!formData.departureLocation.trim()) newErrors.departureLocation = 'Departure location is required';
    if (!formData.arrivalLocation.trim()) newErrors.arrivalLocation = 'Arrival location is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="checklist-form">
      <h2>{checklist ? 'Edit Checklist' : 'New Preflight Checklist'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Flight Information</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="flightNumber">
                Flight Number <span className="required">*</span>
              </label>
              <input
                type="text"
                id="flightNumber"
                name="flightNumber"
                value={formData.flightNumber}
                onChange={handleChange}
                className={errors.flightNumber ? 'error' : ''}
                placeholder="e.g., Outbound F01 L 01"
              />
              {errors.flightNumber && <span className="error-text">{errors.flightNumber}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="date">
                Date <span className="required">*</span>
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={errors.date ? 'error' : ''}
                max={today}
              />
              {errors.date && <span className="error-text">{errors.date}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="filedBy">
                Filed By <span className="required">*</span>
              </label>
              <input
                type="text"
                id="filedBy"
                name="filedBy"
                value={formData.filedBy}
                onChange={handleChange}
                className={errors.filedBy ? 'error' : ''}
              />
              {errors.filedBy && <span className="error-text">{errors.filedBy}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="filingTime">Filing Time</label>
              <input
                type="time"
                id="filingTime"
                name="filingTime"
                value={formData.filingTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="departureLocation">
                Departure Location <span className="required">*</span>
              </label>
              <input
                type="text"
                id="departureLocation"
                name="departureLocation"
                value={formData.departureLocation}
                onChange={handleChange}
                className={errors.departureLocation ? 'error' : ''}
              />
              {errors.departureLocation && <span className="error-text">{errors.departureLocation}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="departureTime">Departure Time</label>
              <input
                type="time"
                id="departureTime"
                name="departureTime"
                value={formData.departureTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="arrivalLocation">
                Arrival Location <span className="required">*</span>
              </label>
              <input
                type="text"
                id="arrivalLocation"
                name="arrivalLocation"
                value={formData.arrivalLocation}
                onChange={handleChange}
                className={errors.arrivalLocation ? 'error' : ''}
              />
              {errors.arrivalLocation && <span className="error-text">{errors.arrivalLocation}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="estimatedArrivalTime">Est. Arrival Time</label>
              <input
                type="time"
                id="estimatedArrivalTime"
                name="estimatedArrivalTime"
                value={formData.estimatedArrivalTime}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-submit">
            {checklist ? 'Update Checklist' : 'Create Checklist'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChecklistForm;

