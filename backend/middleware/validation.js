
function validateChecklist(data) {
  const errors = [];
  
  if (!data.flightNumber || data.flightNumber.trim() === '') {
    errors.push('Flight number is required');
  }
  
  if (!data.date || data.date.trim() === '') {
    errors.push('Date is required');
  }
  
  if (!data.filedBy || data.filedBy.trim() === '') {
    errors.push('Filed by is required');
  }
  
  if (!data.departureLocation || data.departureLocation.trim() === '') {
    errors.push('Departure location is required');
  }
  
  if (!data.arrivalLocation || data.arrivalLocation.trim() === '') {
    errors.push('Arrival location is required');
  }
  
  if (!Array.isArray(data.checks)) {
    errors.push('Checks must be an array');
  }
  
  return errors;
}

function validateChecklistMiddleware(req, res, next) {
  const errors = validateChecklist(req.body);
  
  if (errors.length > 0) {
    return res.status(400).json({ 
      error: 'Validation failed', 
      errors: errors 
    });
  }
  
  next();
}

module.exports = {
  validateChecklist,
  validateChecklistMiddleware
};

