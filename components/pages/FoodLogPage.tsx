'use client'

import React from "react"

import { useState } from 'react'

export default function FoodLogPage() {
  const [foodLog, setFoodLog] = useState([
    { id: 1, time: '7:30 AM', meal: 'Milk with Turmeric', calories: 150 },
    { id: 2, time: '8:00 AM', meal: 'Toast with Ghee', calories: 200 },
    { id: 3, time: '10:30 AM', meal: 'Coconut Water & Dates', calories: 185 },
  ])

  const [waterIntake, setWaterIntake] = useState(5)
  const [newFood, setNewFood] = useState({ time: '', meal: '', calories: '' })

  const addFoodEntry = (e: React.FormEvent) => {
    e.preventDefault()
    if (newFood.meal && newFood.time && newFood.calories) {
      setFoodLog([
        ...foodLog,
        {
          id: Math.max(...foodLog.map((f) => f.id), 0) + 1,
          time: newFood.time,
          meal: newFood.meal,
          calories: parseInt(newFood.calories),
        },
      ])
      setNewFood({ time: '', meal: '', calories: '' })
    }
  }

  const deleteFoodEntry = (id: number) => {
    setFoodLog(foodLog.filter((entry) => entry.id !== id))
  }

  const addWater = () => {
    if (waterIntake < 8) {
      setWaterIntake(waterIntake + 1)
    }
  }

  const totalCalories = foodLog.reduce((sum, entry) => sum + entry.calories, 0)

  return (
    <div className="container">
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--primary-dark)' }}>
          Today's Food Log
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          <div className="card">
            <h3>Total Calories</h3>
            <div className="value">{totalCalories} cal</div>
          </div>
          <div className="card">
            <h3>Water Intake</h3>
            <div className="value">{waterIntake} / 8 L</div>
          </div>
        </div>

        <div className="section">
          <h3 style={{ marginBottom: '20px' }}>Add Food Entry</h3>
          <form onSubmit={addFoodEntry}>
            <div className="form-grid">
              <div>
                <label htmlFor="time">Time</label>
                <input
                  type="time"
                  id="time"
                  value={newFood.time}
                  onChange={(e) =>
                    setNewFood({ ...newFood, time: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label htmlFor="meal">Meal</label>
                <input
                  type="text"
                  id="meal"
                  placeholder="e.g., Rice with Dal"
                  value={newFood.meal}
                  onChange={(e) =>
                    setNewFood({ ...newFood, meal: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label htmlFor="calories">Calories</label>
                <input
                  type="number"
                  id="calories"
                  placeholder="e.g., 300"
                  value={newFood.calories}
                  onChange={(e) =>
                    setNewFood({ ...newFood, calories: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <button type="submit" className="submit-btn" style={{ marginTop: '20px' }}>
              <i className="fas fa-plus"></i> Add Entry
            </button>
          </form>
        </div>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ marginBottom: '20px', color: 'var(--primary-dark)' }}>
          Food Entries
        </h3>
        <div className="section">
          {foodLog.length > 0 ? (
            foodLog.map((entry) => (
              <div
                key={entry.id}
                className="log-item"
              >
                <div>
                  <strong>{entry.meal}</strong>
                  <div style={{ fontSize: '12px', color: '#999' }}>
                    {entry.time}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ color: '#666' }}>{entry.calories} cal</span>
                  <button
                    className="delete-btn"
                    onClick={() => deleteFoodEntry(entry.id)}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: '#999', textAlign: 'center' }}>
              No entries yet. Add your first meal!
            </p>
          )}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '20px', color: 'var(--primary-dark)' }}>
          Water Intake Tracker
        </h3>
        <div className="section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
            <button className="water-btn" onClick={addWater}>
              <i className="fas fa-plus"></i>
            </button>
            <div>
              <p style={{ margin: 0 }}>
                You've had <strong>{waterIntake} glasses</strong> of water today
              </p>
              <p style={{ margin: '5px 0 0', color: '#999', fontSize: '14px' }}>
                Goal: 8 glasses (2L)
              </p>
            </div>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(waterIntake / 8) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}
