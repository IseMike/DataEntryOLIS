// App entry for the React frontend. Handles routing and submit flow.
import './App.css';
import { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { DataEntryForm } from './components/DataEntryForm';
import { ConfirmationPage } from './components/ConfirmationPage';

function AppRoutes() {
  const navigate = useNavigate();
  const [lastSubmitted, setLastSubmitted] = useState(null);

  // POST to backend then navigate to confirmation page
  const handleFormSubmit = async (payload) => {
    try {
      const response = await fetch('http://localhost:8080/api/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Failed to submit');
      const created = await response.json();
      setLastSubmitted(created);
      navigate('/confirm');
    } catch (e) {
      alert('Submission failed');
    }
  };

  return (
    <Routes>
      <Route path="/" element={<div className="App"><div className="form-container"><DataEntryForm onSubmit={handleFormSubmit} /></div></div>} />
      <Route path="/confirm" element={<ConfirmationPage lastSubmitted={lastSubmitted} />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
