const fs = require('fs').promises;
const { DATA_FILE } = require('../config/database');
const { DEFAULT_CHECKS } = require('../config/constants');

async function readData() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

async function getAllChecklists() {
  return await readData();
}

async function getChecklistById(id) {
  const checklists = await readData();
  return checklists.find(c => c.id === id);
}

async function createChecklist(checklistData) {
  const checklists = await readData();
  const newChecklist = {
    id: Date.now().toString(),
    ...checklistData,
    checks: checklistData.checks || DEFAULT_CHECKS.map(check => ({ ...check })),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  checklists.push(newChecklist);
  await writeData(checklists);
  
  return newChecklist;
}

async function updateChecklist(id, checklistData) {
  const checklists = await readData();
  const index = checklists.findIndex(c => c.id === id);
  
  if (index === -1) {
    return null;
  }
  
  const updatedChecklist = {
    ...checklists[index],
    ...checklistData,
    id: id,
    updatedAt: new Date().toISOString()
  };
  
  checklists[index] = updatedChecklist;
  await writeData(checklists);
  
  return updatedChecklist;
}

async function deleteChecklist(id) {
  const checklists = await readData();
  const index = checklists.findIndex(c => c.id === id);
  
  if (index === -1) {
    return false;
  }
  
  checklists.splice(index, 1);
  await writeData(checklists);
  
  return true;
}

async function updateCheckItem(checklistId, checkId, checkData) {
  const checklists = await readData();
  const checklist = checklists.find(c => c.id === checklistId);
  
  if (!checklist) {
    return null;
  }
  
  const checkIndex = checklist.checks.findIndex(c => c.id === parseInt(checkId));
  
  if (checkIndex === -1) {
    return null;
  }
  
  checklist.checks[checkIndex] = {
    ...checklist.checks[checkIndex],
    ...checkData,
    id: parseInt(checkId)
  };
  
  checklist.updatedAt = new Date().toISOString();
  
  const checklistIndex = checklists.findIndex(c => c.id === checklistId);
  checklists[checklistIndex] = checklist;
  await writeData(checklists);
  
  return checklist;
}

module.exports = {
  getAllChecklists,
  getChecklistById,
  createChecklist,
  updateChecklist,
  deleteChecklist,
  updateCheckItem
};

