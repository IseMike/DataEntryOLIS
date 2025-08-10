// Shows the last submitted entry and a table of all entries fetched from the backend.
import { useEffect, useState } from 'react';
import './DataEntryForm.css';
import './ConfirmationPage.css';

export const ConfirmationPage = ({ lastSubmitted }) => {
  const [entries, setEntries] = useState([]);

  // Load all entries when page mounts
  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/entries');
        if (!res.ok) throw new Error('Failed to fetch entries');
        const data = await res.json();
        setEntries(data);
      } catch (e) {
        // ignore
      }
    };
    fetchEntries();
  }, []);

  return (
    <div className="confirmation-card">
      <h2>Submission Received</h2>

      {lastSubmitted ? (
        <div>
          <h3 className="section-title">Submitted Data</h3>
          <div className="form-group">
            <label>Name</label>
            <div>{lastSubmitted.name}</div>
          </div>
          <div className="form-group">
            <label>Age</label>
            <div>{lastSubmitted.age ?? ''}</div>
          </div>
          <div className="form-group">
            <label>Title</label>
            <div>{lastSubmitted.title}</div>
          </div>
          <div className="form-group">
            <label>Hometown</label>
            <div>{lastSubmitted.homeTown ?? ''}</div>
          </div>
          <div className="form-group">
            <label>Submitted At</label>
            <div>{lastSubmitted.submittedAt}</div>
          </div>
        </div>
      ) : (
        <p>No submission found in this session.</p>
      )}

      <h3 className="section-title">Previous Entries</h3>
      <div className="table-wrapper">
        <table className="entries-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Title</th>
              <th>Hometown</th>
              <th>Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(e => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.age}</td>
                <td>{e.title}</td>
                <td>{e.homeTown}</td>
                <td>{e.submittedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


