'use client'

import React from "react"
import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import HomePage from '@/components/pages/HomePage'
import DashboardPage from '@/components/pages/DashboardPage'
import ProfilePage from '@/components/pages/ProfilePage'
import DietPlanPage from '@/components/pages/DietPlanPage'
import FoodLogPage from '@/components/pages/FoodLogPage'
import AppointmentsPage from '@/components/pages/AppointmentsPage'
import ProgressTrackingPage from '@/components/pages/ProgressTrackingPage'
import MyDietPlansPage from '@/components/pages/MyDietPlansPage'
import MyReportsPage from '@/components/pages/MyReportsPage'
import ChatPage from '@/components/pages/ChatPage'
import LoginPage from '@/components/pages/LoginPage'
import HealthJournalPage from '@/components/pages/HealthJournalPage'

export default function AppWrapper() {
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    // Close mobile menu when page changes
    setMobileMenuOpen(false)
  }, [currentPage])

  if (!isHydrated) {
    return null
  }

  const pages: Record<string, React.ReactNode> = {
    home: <HomePage onNavigate={setCurrentPage} />,
    dashboard: <DashboardPage />,
    profile: <ProfilePage />,
    'diet-plan': <DietPlanPage />,
    'food-log': <FoodLogPage />,
    appointments: <AppointmentsPage />,
    'progress-tracking': <ProgressTrackingPage />,
    'my-diet-plans': <MyDietPlansPage />,
    'my-reports': <MyReportsPage />,
    'health-journal': <HealthJournalPage />,
    chat: <ChatPage />,
    login: <LoginPage />,
  }

  return (
    <main>
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={setMobileMenuOpen}
      />
      <div className="page active">
        {pages[currentPage] || pages.home}
      </div>
    </main>
  )
}
