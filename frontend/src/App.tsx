import { useState, useEffect } from 'react';
import './App.css';
import CaseForm from './components/CaseForm';
import CaseList from './components/CaseList';
import CaseVisualization from './components/CaseVisualization';
import type { Case } from '../../shared/types';

const API_BASE = 'http://localhost:3000';

function App() {
  const [cases, setCases] = useState<Case[]>([]);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Fetch all cases on mount
  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      const response = await fetch(`${API_BASE}/cases`);
      if (!response.ok) throw new Error('Failed to fetch cases');
      const data = await response.json();
      setCases(data);
    } catch (error) {
      showMessage('error', 'Failed to load cases');
      console.error(error);
    }
  };

  const handleCreateCase = async (caseData: any) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/cases`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(caseData),
      });

      if (!response.ok) throw new Error('Failed to create case');

      const newCase = await response.json();
      setCases([...cases, newCase]);
      setSelectedCase(newCase);
      showMessage('success', `Case created successfully! ID: ${newCase.id}`);
      setShowForm(false); // Close form after successful creation
    } catch (error) {
      showMessage('error', 'Failed to create case');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  return (
    <div className="app">
      {/* <header className="app-header">
        <h1>🏥 Medical Cases Manager</h1>
        <p>Manage and visualize medical case hierarchies</p>
      </header> */}

      {message && (
        <div className={`message message-${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="app-container">
        <div className="left-panel">
          <section className="form-section">
            <h2>Create New Case</h2>
            {!showForm ? (
              <button 
                className="create-case-btn" 
                onClick={() => setShowForm(true)}
              >
                + Create New Case
              </button>
            ) : (
              <>
                <CaseForm onSubmit={handleCreateCase} loading={loading} />
                <button 
                  className="cancel-btn" 
                  onClick={() => setShowForm(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
              </>
            )}
          </section>

          <section className="list-section">
            <h2>Existing Cases ({cases.length})</h2>
            <CaseList
              cases={cases}
              selectedCase={selectedCase}
              onSelectCase={setSelectedCase}
            />
          </section>
        </div>

        <div className="right-panel">
          <section className="visualization-section">
            <h2>Case Visualization</h2>
            {selectedCase ? (
              <CaseVisualization case={selectedCase} />
            ) : (
              <div className="empty-state">
                <p>👈 Select or create a case to visualize its hierarchy</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
