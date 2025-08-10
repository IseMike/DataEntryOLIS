// Controlled form for collecting entry details and passing them to parent on submit.
import { useState } from 'react';
import './DataEntryForm.css';

export const DataEntryForm = ({ onSubmit }) => {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [title, setTitle] = useState('');
    const [homeTown, setHomeTown] = useState('');

    // Validate minimal fields, normalize age, then call onSubmit
    const handleSubmit = (i) => {
        i.preventDefault();

        if (!name || !title) {
            alert('Name and Title cannot be empty!');
            return;
        }
        const normalizedAge = age === '' ? null : Number(age);
        onSubmit({ name, age: normalizedAge, title, homeTown });
    };

    return (
        <form onSubmit={handleSubmit} className="data-form">
            <h2>Data Entry Form</h2>
            <div className="form-group">
                <label>Name *</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label>Age</label>
                <input
                    type="number"
                    min="0"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />
            </div>
            <div className="form-group">
                <label>Title *</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label>Hometown</label>
                <input
                    type="text"
                    value={homeTown}
                    onChange={(e) => setHomeTown(e.target.value)}
                />
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};
