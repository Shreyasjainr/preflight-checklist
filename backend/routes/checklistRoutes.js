const express = require('express');
const router = express.Router();
const checklistController = require('../controllers/checklistController');
const { validateChecklistMiddleware } = require('../middleware/validation');

router.get('/', checklistController.getAllChecklists);

router.get('/:id', checklistController.getChecklistById);

router.post('/', validateChecklistMiddleware, checklistController.createChecklist);

router.put('/:id', validateChecklistMiddleware, checklistController.updateChecklist);

router.delete('/:id', checklistController.deleteChecklist);

router.patch('/:id/checks/:checkId', checklistController.updateCheckItem);

module.exports = router;

