'use client'

import React from "react"

import { useState } from 'react'

interface ProgressEntry {
  id: number
  date: string
  weight: number
  digestionScore: number
  energyLevel: number
}

export default function ProgressTrackingPage() {
  const [entries, setEntries] = useState<ProgressEntry[]>([
    {
      id: 1,
      date: '2024-03-10',
      weight: 73.5,
      digestionScore: 8,
      energyLevel: 7,
    },
    {
      id: 2,
      date: '2024-03-15',
      weight: 73.2,
      digestionScore: 8.5,
      energyLevel: 8,
    },
    {
      id: 3,
      date: '2024-03-20',
      weight: 72.8,
      digestionScore: 9,
      energyLevel: 8.5,
    },
    {
      id: 4,
      date: '2024-03-25',
      weight: 72.5,
      digestionScore: 8.8,
      energyLevel: 8.2,
    },
  ])

  const [newEntry, setNewEntry] = useState({
    weight: '',
    digestionScore: '',
    energyLevel: '',
  })

  const [timeFilter, setTimeFilter] = useState('week')

  const addProgressEntry = (e: React.FormEvent) => {
    e.preventDefault()
    if (newEntry.weight && newEntry.digestionScore && newEntry.energyLevel) {
      const entry: ProgressEntry = {
        id: Math.max(...entries.map((e) => e.id), 0) + 1,
        date: new Date().toISOString().split('T')[0],
        weight: parseFloat(newEntry.weight),
        digestionScore: parseFloat(newEntry.digestionScore),
        energyLevel: parseFloat(newEntry.energyLevel),
      }
      setEntries([...entries, entry])
      setNewEntry({
        weight: '',
        digestionScore: '',
        energyLevel: '',
      })
      alert('Progress entry added successfully!')
    }
  }

  const deleteEntry = (id: number) => {
    setEntries(entries.filter((e) => e.id !== id))
  }

  const avgWeight =
    entries.length > 0
      ? (entries.reduce((sum, e) => sum + e.weight, 0) / entries.length).toFixed(1)
      : 0
  const avgDigestion =
    entries.length > 0
      ? (
          entries.reduce((sum, e) => sum + e.digestionScore, 0) / entries.length
        ).toFixed(1)
      : 0
  const avgEnergy =
    entries.length > 0
      ? (
          entries.reduce((sum, e) => sum + e.energyLevel, 0) / entries.length
        ).toFixed(1)
      : 0

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>Progress Tracking</h1>
          <p>
            Monitor your health improvements through weight tracking, digestion
            scores, and energy levels
          </p>
        </div>
      </div>

      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ backgroundColor: '#D97706' }}
            >
              <i className="fas fa-weight"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{avgWeight} kg</div>
              <div className="stat-label">Average Weight</div>
              <div className="stat-trend trend-down">
                <i className="fas fa-arrow-down"></i> 1 kg down
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ backgroundColor: '#10B981' }}
            >
              <i className="fas fa-smile"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{avgDigestion}/10</div>
              <div className="stat-label">Digestion Score</div>
              <div className="stat-trend trend-up">
                <i className="fas fa-arrow-up"></i> Improving
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ backgroundColor: '#F59E0B' }}
            >
              <i className="fas fa-bolt"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{avgEnergy}/10</div>
              <div className="stat-label">Energy Level</div>
              <div className="stat-trend trend-up">
                <i className="fas fa-arrow-up"></i> Very positive
              </div>
            </div>
          </div>
        </div>

        <div className="charts-section">
          <div className="section-title">
            <i className="fas fa-chart-line"></i> Progress Charts
          </div>

          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-header">
                <div className="chart-title">Weight Progression</div>
                <div className="time-filter">
                  {['week', 'month', 'quarter'].map((period) => (
                    <button
                      key={period}
                      className={`filter-btn ${
                        timeFilter === period ? 'active' : ''
                      }`}
                      onClick={() => setTimeFilter(period)}
                    >
                      {period.charAt(0).toUpperCase() + period.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="chart-container">
                <div
                  style={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-around',
                    gap: '10px',
                  }}
                >
                  {entries.map((entry) => (
                    <div
                      key={entry.id}
                      style={{
                        flex: 1,
                        height: `${(entry.weight / 75) * 100}%`,
                        background: 'linear-gradient(135deg, #D97706, #F59E0B)',
                        borderRadius: '4px 4px 0 0',
                        position: 'relative',
                      }}
                      title={`${entry.date}: ${entry.weight}kg`}
                    >
                      <div
                        style={{
                          fontSize: '12px',
                          position: 'absolute',
                          bottom: '-20px',
                          left: 0,
                          right: 0,
                          textAlign: 'center',
                        }}
                      >
                        {entry.weight}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <div className="chart-title">Digestion & Energy Scores</div>
              </div>
              <div className="chart-container">
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '14px',
                  }}
                >
                  <thead>
                    <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <th style={{ textAlign: 'left', padding: '8px' }}>Date</th>
                      <th style={{ textAlign: 'left', padding: '8px' }}>
                        Digestion
                      </th>
                      <th style={{ textAlign: 'left', padding: '8px' }}>
                        Energy
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((entry) => (
                      <tr
                        key={entry.id}
                        style={{ borderBottom: '1px solid #e5e7eb' }}
                      >
                        <td style={{ padding: '8px' }}>{entry.date}</td>
                        <td style={{ padding: '8px' }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px',
                            }}
                          >
                            <div
                              style={{
                                width: '100px',
                                height: '4px',
                                background: '#e5e7eb',
                                borderRadius: '2px',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                style={{
                                  height: '100%',
                                  width: `${entry.digestionScore * 10}%`,
                                  background: '#10B981',
                                }}
                              ></div>
                            </div>
                            {entry.digestionScore}
                          </div>
                        </td>
                        <td style={{ padding: '8px' }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px',
                            }}
                          >
                            <div
                              style={{
                                width: '100px',
                                height: '4px',
                                background: '#e5e7eb',
                                borderRadius: '2px',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                style={{
                                  height: '100%',
                                  width: `${entry.energyLevel * 10}%`,
                                  background: '#F59E0B',
                                }}
                              ></div>
                            </div>
                            {entry.energyLevel}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="log-section">
          <h2 style={{ color: 'var(--primary-dark)', marginBottom: '20px' }}>
            Add Progress Entry
          </h2>
          <form onSubmit={addProgressEntry}>
            <div className="log-form">
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-weight"></i> Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="form-input"
                  placeholder="e.g., 72.5"
                  value={newEntry.weight}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, weight: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-smile"></i> Digestion Score (1-10)
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  className="form-input"
                  placeholder="e.g., 8"
                  value={newEntry.digestionScore}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, digestionScore: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-bolt"></i> Energy Level (1-10)
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  className="form-input"
                  placeholder="e.g., 8"
                  value={newEntry.energyLevel}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, energyLevel: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <button type="submit" className="submit-btn">
              <i className="fas fa-plus"></i> Add Entry
            </button>
          </form>
        </div>

        <div className="entries-section">
          <h2 style={{ color: 'var(--primary-dark)', marginBottom: '20px' }}>
            Progress History
          </h2>
          <div className="entries-table">
            <div className="table-header">
              <div>Date</div>
              <div>Weight (kg)</div>
              <div>Digestion</div>
              <div>Energy</div>
              <div></div>
            </div>
            {entries.map((entry) => (
              <div key={entry.id} className="table-row">
                <div>{entry.date}</div>
                <div>{entry.weight}</div>
                <div>{entry.digestionScore}/10</div>
                <div>{entry.energyLevel}/10</div>
                <div>
                  <button
                    className="delete-btn"
                    onClick={() => deleteEntry(entry.id)}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
