'use client'

import React from "react"

import { useState } from 'react'

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      date: '2024-03-20',
      time: '10:00 AM',
      type: 'Diet Consultation',
      status: 'Confirmed',
    },
    {
      id: 2,
      doctor: 'Dr. Rajesh Kumar',
      date: '2024-03-27',
      time: '2:00 PM',
      type: 'Health Assessment',
      status: 'Pending',
    },
  ])

  const [showBookForm, setShowBookForm] = useState(false)
  const [newAppointment, setNewAppointment] = useState({
    doctor: '',
    date: '',
    time: '',
    type: 'Diet Consultation',
  })

  const bookAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    if (newAppointment.doctor && newAppointment.date && newAppointment.time) {
      setAppointments([
        ...appointments,
        {
          id: Math.max(...appointments.map((a) => a.id), 0) + 1,
          doctor: newAppointment.doctor,
          date: newAppointment.date,
          time: newAppointment.time,
          type: newAppointment.type,
          status: 'Confirmed',
        },
      ])
      setNewAppointment({
        doctor: '',
        date: '',
        time: '',
        type: 'Diet Consultation',
      })
      setShowBookForm(false)
      alert('Appointment booked successfully!')
    }
  }

  const cancelAppointment = (id: number) => {
    setAppointments(appointments.filter((a) => a.id !== id))
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: 'var(--primary-dark)', margin: 0 }}>
          Appointments
        </h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowBookForm(!showBookForm)}
        >
          <i className="fas fa-calendar-plus"></i> Book Appointment
        </button>
      </div>

      {showBookForm && (
        <div className="section" style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Book New Appointment</h3>
          <form onSubmit={bookAppointment}>
            <div className="form-grid">
              <div>
                <label htmlFor="doctor">Select Dietitian</label>
                <select
                  id="doctor"
                  value={newAppointment.doctor}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, doctor: e.target.value })
                  }
                  required
                >
                  <option value="">Choose a dietitian</option>
                  <option>Dr. Sarah Johnson</option>
                  <option>Dr. Rajesh Kumar</option>
                  <option>Dr. Priya Patel</option>
                </select>
              </div>
              <div>
                <label htmlFor="appointDate">Date</label>
                <input
                  type="date"
                  id="appointDate"
                  value={newAppointment.date}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, date: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label htmlFor="appointTime">Time</label>
                <input
                  type="time"
                  id="appointTime"
                  value={newAppointment.time}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, time: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label htmlFor="appointType">Appointment Type</label>
                <select
                  id="appointType"
                  value={newAppointment.type}
                  onChange={(e) =>
                    setNewAppointment({ ...newAppointment, type: e.target.value })
                  }
                >
                  <option>Diet Consultation</option>
                  <option>Health Assessment</option>
                  <option>Progress Review</option>
                </select>
              </div>
            </div>
            <button type="submit" className="submit-btn" style={{ marginTop: '20px' }}>
              <i className="fas fa-check"></i> Confirm Booking
            </button>
          </form>
        </div>
      )}

      <div id="appointmentList">
        {appointments.length > 0 ? (
          appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="appointment-item"
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                }}
              >
                <div>
                  <h4 style={{ margin: '0 0 8px 0', color: 'var(--primary-dark)' }}>
                    <i className="fas fa-user-md" style={{ marginRight: '8px' }}></i>
                    {appointment.doctor}
                  </h4>
                  <p style={{ margin: '0 0 6px 0', fontSize: '14px', color: '#666' }}>
                    <i className="fas fa-calendar"></i> {appointment.date} at{' '}
                    {appointment.time}
                  </p>
                  <p style={{ margin: '0', fontSize: '14px', color: '#666' }}>
                    <i className="fas fa-stethoscope"></i> {appointment.type}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      backgroundColor:
                        appointment.status === 'Confirmed'
                          ? '#DCFCE7'
                          : '#FEF3C7',
                      color:
                        appointment.status === 'Confirmed' ? '#16A34A' : '#D97706',
                    }}
                  >
                    {appointment.status}
                  </span>
                  <button
                    className="delete-btn"
                    onClick={() => cancelAppointment(appointment.id)}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div
            style={{
              textAlign: 'center',
              color: '#9ca3af',
              padding: '20px',
            }}
          >
            <i
              className="fas fa-calendar-times"
              style={{ fontSize: '2rem', marginBottom: '10px', display: 'block' }}
            ></i>
            <p>No appointments scheduled. Book one now!</p>
          </div>
        )}
      </div>
    </div>
  )
}
