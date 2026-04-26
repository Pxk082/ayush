'use client'

import { useState } from 'react'

export default function HealthJournalPage() {
  const [journalEntries, setJournalEntries] = useState([
    {
      id: 1,
      date: '2024-12-10',
      mood: 'Happy',
      sleepHours: 7.5,
      symptoms: ['Fatigue'],
      notes: 'Had a great morning walk and felt energized',
      energyLevel: 8,
    },
    {
      id: 2,
      date: '2024-12-09',
      mood: 'Neutral',
      sleepHours: 6,
      symptoms: ['Headache', 'Fatigue'],
      notes: 'Busy day at work, less sleep than usual',
      energyLevel: 5,
    },
  ])

  const [newEntry, setNewEntry] = useState({
    mood: 'Neutral',
    sleepHours: 7,
    symptoms: [],
    notes: '',
    energyLevel: 5,
  })

  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])

  const symptomOptions = [
    'Headache',
    'Fatigue',
    'Digestion Issues',
    'Joint Pain',
    'Skin Issues',
    'Anxiety',
    'Insomnia',
    'Bloating',
  ]

  const moodOptions = ['Very Happy', 'Happy', 'Neutral', 'Sad', 'Very Sad']
  const energyLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    )
  }

  const handleAddEntry = () => {
    if (!newEntry.notes.trim()) {
      alert('Please add some notes to your journal entry')
      return
    }

    const today = new Date().toISOString().split('T')[0]
    const entry = {
      id: journalEntries.length + 1,
      date: today,
      mood: newEntry.mood,
      sleepHours: newEntry.sleepHours,
      symptoms: selectedSymptoms,
      notes: newEntry.notes,
      energyLevel: newEntry.energyLevel,
    }

    setJournalEntries([entry, ...journalEntries])
    setNewEntry({
      mood: 'Neutral',
      sleepHours: 7,
      symptoms: [],
      notes: '',
      energyLevel: 5,
    })
    setSelectedSymptoms([])
  }

  return (
    <div className="page-content">
      <div className="container">
        <h2 className="page-title">Health Journal</h2>
        <p className="page-subtitle">
          Track your daily wellness, mood, sleep, and symptoms
        </p>

        <div className="health-journal-container">
          {/* New Entry Form */}
          <div className="journal-form-card">
            <h3>New Journal Entry</h3>

            {/* Mood Selection */}
            <div className="form-group">
              <label>How are you feeling today?</label>
              <div className="mood-options">
                {moodOptions.map((mood) => (
                  <button
                    key={mood}
                    className={`mood-btn ${
                      newEntry.mood === mood ? 'active' : ''
                    }`}
                    onClick={() =>
                      setNewEntry({ ...newEntry, mood })
                    }
                  >
                    <i
                      className={`fas ${
                        mood === 'Very Happy'
                          ? 'fa-grin-stars'
                          : mood === 'Happy'
                            ? 'fa-smile'
                            : mood === 'Neutral'
                              ? 'fa-meh'
                              : mood === 'Sad'
                                ? 'fa-frown'
                                : 'fa-tired'
                      }`}
                    ></i>
                    <span>{mood}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sleep Hours */}
            <div className="form-group">
              <label>Hours of Sleep Last Night</label>
              <div className="sleep-input">
                <input
                  type="number"
                  min="0"
                  max="24"
                  step="0.5"
                  value={newEntry.sleepHours}
                  onChange={(e) =>
                    setNewEntry({
                      ...newEntry,
                      sleepHours: parseFloat(e.target.value),
                    })
                  }
                />
                <span className="input-label">hours</span>
              </div>
            </div>

            {/* Energy Level */}
            <div className="form-group">
              <label>Energy Level (1-10)</label>
              <div className="energy-slider">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newEntry.energyLevel}
                  onChange={(e) =>
                    setNewEntry({
                      ...newEntry,
                      energyLevel: parseInt(e.target.value),
                    })
                  }
                  className="slider"
                />
                <div className="energy-display">
                  <span className="energy-value">
                    {newEntry.energyLevel}
                  </span>
                  <span className="energy-label">/10</span>
                </div>
              </div>
            </div>

            {/* Symptoms */}
            <div className="form-group">
              <label>Any Symptoms? (Select all that apply)</label>
              <div className="symptoms-grid">
                {symptomOptions.map((symptom) => (
                  <button
                    key={symptom}
                    className={`symptom-btn ${
                      selectedSymptoms.includes(symptom) ? 'active' : ''
                    }`}
                    onClick={() => handleSymptomToggle(symptom)}
                  >
                    <i className="fas fa-check"></i>
                    {symptom}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="form-group">
              <label>Journal Notes</label>
              <textarea
                placeholder="Write your wellness notes, observations, or any additional details..."
                value={newEntry.notes}
                onChange={(e) =>
                  setNewEntry({ ...newEntry, notes: e.target.value })
                }
                rows={5}
              ></textarea>
            </div>

            <button className="btn btn-primary full-width" onClick={handleAddEntry}>
              <i className="fas fa-save"></i> Save Journal Entry
            </button>
          </div>

          {/* Journal Entries Display */}
          <div className="journal-entries">
            <h3>Recent Entries</h3>
            {journalEntries.length === 0 ? (
              <p className="no-entries">No entries yet. Start your wellness journey today!</p>
            ) : (
              journalEntries.map((entry) => (
                <div key={entry.id} className="journal-entry-card">
                  <div className="entry-header">
                    <div className="entry-date">
                      <i className="fas fa-calendar"></i>
                      {new Date(entry.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                    <div className="entry-mood">
                      <i
                        className={`fas ${
                          entry.mood === 'Very Happy'
                            ? 'fa-grin-stars'
                            : entry.mood === 'Happy'
                              ? 'fa-smile'
                              : entry.mood === 'Neutral'
                                ? 'fa-meh'
                                : entry.mood === 'Sad'
                                  ? 'fa-frown'
                                  : 'fa-tired'
                        }`}
                      ></i>
                      {entry.mood}
                    </div>
                  </div>

                  <div className="entry-stats">
                    <div className="stat">
                      <span className="stat-label">Sleep</span>
                      <span className="stat-value">
                        {entry.sleepHours}h
                      </span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Energy</span>
                      <span className="stat-value">
                        {entry.energyLevel}/10
                      </span>
                    </div>
                    {entry.symptoms.length > 0 && (
                      <div className="stat">
                        <span className="stat-label">Symptoms</span>
                        <span className="stat-value">
                          {entry.symptoms.length}
                        </span>
                      </div>
                    )}
                  </div>

                  {entry.symptoms.length > 0 && (
                    <div className="entry-symptoms">
                      <strong>Symptoms:</strong>
                      <div className="symptoms-list">
                        {entry.symptoms.map((symptom) => (
                          <span
                            key={symptom}
                            className="symptom-tag"
                          >
                            {symptom}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="entry-notes">
                    <strong>Notes:</strong>
                    <p>{entry.notes}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .health-journal-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-top: 40px;
        }

        .journal-form-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .journal-form-card h3 {
          color: var(--primary-dark);
          margin-bottom: 25px;
          font-size: 1.4rem;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-group label {
          display: block;
          margin-bottom: 12px;
          color: var(--primary-dark);
          font-weight: 600;
          font-size: 0.95rem;
        }

        .mood-options {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .mood-btn {
          flex: 1;
          min-width: 80px;
          padding: 12px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          color: var(--primary-dark);
        }

        .mood-btn:hover {
          border-color: var(--primary-color);
        }

        .mood-btn.active {
          background: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
        }

        .mood-btn i {
          font-size: 1.5rem;
        }

        .mood-btn span {
          font-size: 0.8rem;
          text-align: center;
        }

        .sleep-input {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sleep-input input {
          width: 80px;
          padding: 10px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          font-size: 1rem;
          color: var(--primary-dark);
        }

        .sleep-input input:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        .input-label {
          color: var(--light-text);
          font-weight: 500;
        }

        .energy-slider {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .slider {
          flex: 1;
          height: 6px;
          border-radius: 3px;
          background: #e5e7eb;
          outline: none;
          -webkit-appearance: none;
        }

        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--primary-color);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .slider::-webkit-slider-thumb:hover {
          background: var(--primary-dark);
          transform: scale(1.1);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--primary-color);
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
        }

        .energy-display {
          display: flex;
          align-items: baseline;
          gap: 5px;
        }

        .energy-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .energy-label {
          color: var(--light-text);
        }

        .symptoms-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .symptom-btn {
          padding: 10px 15px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          transition: all 0.3s ease;
          color: var(--primary-dark);
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .symptom-btn:hover {
          border-color: var(--primary-color);
        }

        .symptom-btn.active {
          background: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
        }

        .symptom-btn i {
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .symptom-btn.active i {
          opacity: 1;
        }

        .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          font-family: inherit;
          font-size: 0.95rem;
          color: var(--primary-dark);
          resize: vertical;
        }

        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        .full-width {
          width: 100%;
        }

        .journal-entries {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .journal-entries h3 {
          color: var(--primary-dark);
          font-size: 1.4rem;
        }

        .no-entries {
          text-align: center;
          color: var(--light-text);
          padding: 40px 20px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .journal-entry-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border-left: 5px solid var(--primary-color);
        }

        .entry-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          padding-bottom: 15px;
          border-bottom: 1px solid #e5e7eb;
        }

        .entry-date {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--light-text);
          font-weight: 600;
        }

        .entry-mood {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--primary-color);
          font-weight: 600;
        }

        .entry-mood i {
          font-size: 1.3rem;
        }

        .entry-stats {
          display: flex;
          gap: 20px;
          margin-bottom: 15px;
          padding: 12px;
          background: #f9fafb;
          border-radius: 8px;
        }

        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--light-text);
          text-transform: uppercase;
          font-weight: 600;
        }

        .stat-value {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .entry-symptoms {
          margin-bottom: 12px;
        }

        .entry-symptoms strong {
          display: block;
          margin-bottom: 8px;
          color: var(--primary-dark);
        }

        .symptoms-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .symptom-tag {
          background: #fee2e2;
          color: #991b1b;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .entry-notes {
          margin-top: 12px;
        }

        .entry-notes strong {
          display: block;
          margin-bottom: 8px;
          color: var(--primary-dark);
        }

        .entry-notes p {
          color: var(--light-text);
          line-height: 1.5;
          margin: 0;
        }

        @media (max-width: 768px) {
          .health-journal-container {
            grid-template-columns: 1fr;
          }

          .symptoms-grid {
            grid-template-columns: 1fr;
          }

          .entry-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .mood-options {
            gap: 8px;
          }

          .mood-btn {
            min-width: 70px;
          }
        }
      `}</style>
    </div>
  )
}
