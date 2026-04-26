'use client'

import { useState } from 'react'

interface NavigationProps {
  currentPage: string
  onNavigate: (page: string) => void
  mobileMenuOpen: boolean
  onToggleMobileMenu: (open: boolean) => void
}

export default function Navigation({
  currentPage,
  onNavigate,
  mobileMenuOpen,
  onToggleMobileMenu,
}: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'profile', label: 'Profile' },
    { id: 'diet-plan', label: 'Diet Plan' },
    { id: 'food-log', label: 'Food Log' },
    { id: 'appointments', label: 'Appointments' },
    { id: 'progress-tracking', label: 'Progress' },
    { id: 'my-diet-plans', label: 'My Diet Plans' },
    { id: 'my-reports', label: 'My Reports' },
    { id: 'health-journal', label: 'Health Journal' },
    { id: 'chat', label: 'Chat' },
    { id: 'login', label: 'Login' },
  ]

  return (
    <nav className="main-nav">
      <div className="container nav-container">
        <div className="logo">
          <div className="logo-icon">
            <i className="fas fa-spa"></i>
          </div>
          <div className="logo-text">
            <h1>Ayurvedic Wellness</h1>
            <p>Holistic Health & Nutrition Platform</p>
          </div>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => onToggleMobileMenu(!mobileMenuOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
