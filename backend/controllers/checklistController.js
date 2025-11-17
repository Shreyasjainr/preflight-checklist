const checklistService = require('../services/checklistService');
const { asyncHandler } = require('../middleware/errorHandler');

const getAllChecklists = asyncHandler(async (req, res) => {
  const checklists = await checklistService.getAllChecklists();
  res.json(checklists);
});

const getChecklistById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const checklist = await checklistService.getChecklistById(id);
  
  if (!checklist) {
    return res.status(404).json({ error: 'Checklist not found' });
  }
  
  res.json(checklist);
});

const createChecklist = asyncHandler(async (req, res) => {
  const checklist = await checklistService.createChecklist(req.body);
  res.status(201).json(checklist);
});

const updateChecklist = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const checklist = await checklistService.updateChecklist(id, req.body);
  
  if (!checklist) {
    return res.status(404).json({ error: 'Checklist not found' });
  }
  
  res.json(checklist);
});

const deleteChecklist = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await checklistService.deleteChecklist(id);
  
  if (!deleted) {
    return res.status(404).json({ error: 'Checklist not found' });
  }
  
  res.status(204).send();
});

const updateCheckItem = asyncHandler(async (req, res) => {
  const { id, checkId } = req.params;
  const checklist = await checklistService.updateCheckItem(id, checkId, req.body);
  
  if (!checklist) {
    return res.status(404).json({ error: 'Checklist or check item not found' });
  }
  
  res.json(checklist);
});

module.exports = {
  getAllChecklists,
  getChecklistById,
  createChecklist,
  updateChecklist,
  deleteChecklist,
  updateCheckItem
};

