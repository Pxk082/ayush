'use client'

export default function DashboardPage() {
  return (
    <div className="container">
      <div className="stats">
        <div className="card">
          <h3>Weight</h3>
          <div className="value">72 kg</div>
        </div>
        <div className="card">
          <h3>BMI</h3>
          <div className="value">24.5</div>
        </div>
        <div className="card">
          <h3>Daily Steps</h3>
          <div className="value">8,432</div>
        </div>
        <div className="card">
          <h3>Water Intake</h3>
          <div className="value">6/8 L</div>
        </div>
      </div>

      <div className="actions">
        <button className="action-btn">
          <i className="fas fa-apple-alt"></i> Log Meal
        </button>
        <button className="action-btn">
          <i className="fas fa-tint"></i> Log Water
        </button>
        <button className="action-btn">
          <i className="fas fa-calendar"></i> Book Appointment
        </button>
        <button className="action-btn">
          <i className="fas fa-comments"></i> Chat with Dietitian
        </button>
      </div>

      <div className="summary">
        <div className="summary-item">
          <h3>Today's Plan Progress</h3>
          <div style={{ marginTop: '10px' }}>
            <div
              style={{
                height: '8px',
                background: '#e5e7eb',
                borderRadius: '10px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: '65%',
                  background: '#16a34a',
                  transition: 'width 0.3s ease',
                }}
              ></div>
            </div>
            <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
              65% Complete
            </p>
          </div>
        </div>
        <div className="summary-item">
          <h3>Recent Activity</h3>
          <ul style={{ listStyle: 'none', marginTop: '10px' }}>
            <li style={{ fontSize: '14px', padding: '5px 0' }}>
              ✓ Breakfast logged
            </li>
            <li style={{ fontSize: '14px', padding: '5px 0' }}>
              ✓ Water intake updated
            </li>
            <li style={{ fontSize: '14px', padding: '5px 0' }}>
              • Lunch pending
            </li>
          </ul>
        </div>
        <div className="summary-item">
          <h3>Upcoming Appointments</h3>
          <p style={{ marginTop: '10px', fontSize: '14px' }}>
            Next appointment with Dr. Sarah on Mar 20
          </p>
        </div>
      </div>
    </div>
  )
}
