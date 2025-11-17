import React, { useState, useEffect } from 'react';
import './App.css';
import ChecklistList from './components/ChecklistList';
import ChecklistForm from './components/ChecklistForm';
import ChecklistDetail from './components/ChecklistDetail';
import { getChecklists, createChecklist, updateChecklist, deleteChecklist } from './services/api';

function App() {
  const [checklists, setChecklists] = useState([]);
  const [selectedChecklist, setSelectedChecklist] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadChecklists();
  }, []);

  const loadChecklists = async () => {
    try {
      setLoading(true);
      const data = await getChecklists();
      setChecklists(data);
      setError(null);
    } catch (err) {
      setError('Failed to load checklists. Please check if the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateChecklist = async (checklistData) => {
    try {
      const newChecklist = await createChecklist(checklistData);
      setChecklists([...checklists, newChecklist]);
      setIsFormOpen(false);
      setError(null);
    } catch (err) {
      setError('Failed to create checklist');
      console.error(err);
      throw err;
    }
  };

  const handleUpdateChecklist = async (id, checklistData) => {
    try {
      const updatedChecklist = await updateChecklist(id, checklistData);
      setChecklists(checklists.map(c => c.id === id ? updatedChecklist : c));
      setSelectedChecklist(updatedChecklist);
      setError(null);
    } catch (err) {
      setError('Failed to update checklist');
      console.error(err);
      throw err;
    }
  };

  const handleDeleteChecklist = async (id) => {
    try {
      await deleteChecklist(id);
      setChecklists(checklists.filter(c => c.id !== id));
      if (selectedChecklist && selectedChecklist.id === id) {
        setSelectedChecklist(null);
      }
      setError(null);
    } catch (err) {
      setError('Failed to delete checklist');
      console.error(err);
    }
  };

  const handleEditChecklist = (checklist) => {
    setSelectedChecklist(checklist);
    setIsFormOpen(true);
  };

  const handleViewChecklist = (checklist) => {
    setSelectedChecklist(checklist);
    setIsFormOpen(false);
  };

  const handleNewChecklist = () => {
    setSelectedChecklist(null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    if (!selectedChecklist) {
      setSelectedChecklist(null);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Preflight Checklist Management</h1>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <main className="App-main">
        {loading ? (
          <div className="loading">Loading checklists...</div>
        ) : (
          <>
            <div className="sidebar">
              <ChecklistList
                checklists={checklists}
                selectedChecklist={selectedChecklist}
                onSelectChecklist={handleViewChecklist}
                onEditChecklist={handleEditChecklist}
                onDeleteChecklist={handleDeleteChecklist}
                onNewChecklist={handleNewChecklist}
              />
            </div>

            <div className="content">
              {isFormOpen ? (
                <ChecklistForm
                  checklist={selectedChecklist}
                  onSubmit={selectedChecklist ? 
                    (data) => handleUpdateChecklist(selectedChecklist.id, data) : 
                    handleCreateChecklist}
                  onCancel={handleCloseForm}
                />
              ) : selectedChecklist ? (
                <ChecklistDetail
                  checklist={selectedChecklist}
                  onUpdate={handleUpdateChecklist}
                  onEdit={() => handleEditChecklist(selectedChecklist)}
                  onDelete={() => handleDeleteChecklist(selectedChecklist.id)}
                  onClose={() => setSelectedChecklist(null)}
                />
              ) : (
                <div className="welcome-message">
                  <h2>Welcome to Preflight Checklist Manager</h2>
                  <p>Select a checklist from the sidebar or create a new one to get started.</p>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;

