'use client'

interface HomePageProps {
  onNavigate: (page: string) => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const phase1Features = [
    {
      id: 'dashboard',
      title: 'Patient Dashboard',
      icon: 'fa-tachometer-alt',
      status: 'Active',
      description: 'Main landing page with health overview, stats, and quick actions',
      features: [
        'Health metrics tracking',
        'Quick action buttons',
        "Today's summary",
      ],
    },
    {
      id: 'profile',
      title: 'My Profile',
      icon: 'fa-user-circle',
      status: 'Active',
      description: 'Personal information, health details, and guardian setup',
      features: [
        'Personal information',
        'Age verification',
        'Health details',
      ],
    },
    {
      id: 'diet-plan',
      title: "Today's Diet Plan",
      icon: 'fa-utensils',
      status: 'Active',
      description: 'Detailed meal view with portion sizes and cooking instructions',
      features: [
        'Detailed meal view',
        'Portion sizes',
        'Completion tracking',
      ],
    },
    {
      id: 'food-log',
      title: 'Food Logging',
      icon: 'fa-apple-alt',
      status: 'Active',
      description: 'Track daily food intake and monitor water intake',
      features: [
        'Food tracking',
        'Portion size selector',
        'Water intake tracker',
      ],
    },
    {
      id: 'appointments',
      title: 'Appointments',
      icon: 'fa-calendar-check',
      status: 'Active',
      description: 'Book, view, and manage appointments with dietitians',
      features: [
        'Book appointments',
        'View upcoming',
        'Cancel/reschedule',
      ],
    },
    {
      id: 'chat',
      title: 'Chat with Dietitian',
      icon: 'fa-comments',
      status: 'Active',
      description: 'Real-time messaging with your dietitian and file sharing',
      features: [
        'Real-time messaging',
        'Message history',
        'File sharing',
      ],
    },
  ]

  const phase2Features = [
    {
      id: 'progress-tracking',
      title: 'Progress Tracking',
      icon: 'fa-chart-line',
      status: 'Active',
      description: 'Track weight, digestion scores, energy levels with custom charts',
      bgGradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
      features: [
        'Weight tracking charts',
        'Digestion score logs',
        'Energy level tracking',
        'Custom chart generation',
      ],
    },
    {
      id: 'my-diet-plans',
      title: 'My Diet Plans',
      icon: 'fa-clipboard-list',
      status: 'Active',
      description: 'All assigned diet plans, historical archive, and shopping lists',
      bgGradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
      features: [
        'All assigned diet plans',
        'Historical plans archive',
        'Shopping list generator',
        'Plan export options',
      ],
    },
    {
      id: 'my-reports',
      title: 'My Reports',
      icon: 'fa-file-medical',
      status: 'Active',
      description: 'View, download, and generate health reports in PDF format',
      bgGradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
      features: [
        'View/download health reports',
        'PDF generation',
        'Report history',
        'Share reports securely',
      ],
    },
    {
      id: 'health-journal',
      title: 'Health Journal',
      icon: 'fa-book-medical',
      status: 'Active',
      description: 'Daily wellness diary with mood, sleep, and symptom tracking',
      bgGradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
      features: [
        'Daily wellness diary',
        'Mood & sleep tracking',
        'Symptom logging',
        'Weekly insights',
      ],
      comingSoon: false,
    },
  ]

  const FeatureCard = ({
    feature,
    isPhase2,
  }: {
    feature: (typeof phase1Features)[0] | (typeof phase2Features)[0]
    isPhase2?: boolean
  }) => (
    <div className="dashboard-card">
      <div className="card-header">
        <div
          className="card-icon"
          style={{
            backgroundColor: isPhase2
              ? 'rgb(217, 119, 6)'
              : 'var(--primary-color)',
          }}
        >
          <i className={`fas ${feature.icon}`}></i>
        </div>
        <h3>
          {feature.title}{' '}
          <span
            className={`status-badge ${
              feature.status === 'Active'
                ? 'status-active'
                : feature.status === 'Coming Soon'
                  ? 'status-coming-soon'
                  : 'status-planned'
            }`}
          >
            {feature.status}
          </span>
        </h3>
        <p>{feature.description}</p>
      </div>
      <div className="card-body">
        <ul>
          {feature.features.map((feat, idx) => (
            <li key={idx}>
              <i className="fas fa-check-circle"></i> {feat}
            </li>
          ))}
        </ul>
      </div>
      <div className="card-footer">
        {!feature.comingSoon ? (
          <button
            className="card-btn"
            onClick={() => onNavigate(feature.id)}
          >
            <i className="fas fa-external-link-alt"></i> Open{' '}
            {feature.title.split(' ')[0]}
          </button>
        ) : (
          <button className="coming-soon-btn" disabled>
            <i className="fas fa-clock"></i> Coming Soon
          </button>
        )}
      </div>
    </div>
  )

  return (
    <>
      <div className="hero">
        <div className="container">
          <h2>Your Personalized Ayurvedic Wellness Journey</h2>
          <p>
            Access personalized diet plans, track your health progress, connect
            with certified dietitians, and embrace holistic wellness—all in one
            integrated platform.
          </p>
          <div className="cta-buttons">
            <button
              className="btn btn-primary"
              onClick={() => onNavigate('dashboard')}
            >
              <i className="fas fa-play-circle"></i> Start Your Journey
            </button>
            <button className="btn btn-secondary">
              <i className="fas fa-video"></i> Watch Demo
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <h2 style={{ marginBottom: '30px', color: 'var(--primary-dark)' }}>
          🎯 Phase 1 - Core Features
        </h2>
        <div className="dashboard-grid">
          {phase1Features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>

        <h2
          style={{
            margin: '80px 0 30px',
            color: 'var(--primary-dark)',
            paddingTop: '30px',
            borderTop: '2px solid #e5e7eb',
          }}
        >
          🎯 Phase 2 - Enhancement Features
        </h2>
        <div className="dashboard-grid">
          {phase2Features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} isPhase2 />
          ))}
        </div>
      </div>
    </>
  )
}
