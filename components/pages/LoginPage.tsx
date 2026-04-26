'use client'

import React from "react"

import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      alert('Login successful!')
      setEmail('')
      setPassword('')
    }
  }

  return (
    <div className="container login-container">
      <div className="login-card">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div
            style={{
              fontSize: '2.5rem',
              color: 'var(--primary-color)',
              marginBottom: '15px',
            }}
          >
            <i className="fas fa-spa"></i>
          </div>
          <h2 style={{ color: 'var(--primary-dark)', margin: 0 }}>
            Ayurvedic Wellness
          </h2>
          <p style={{ color: 'var(--light-text)', margin: '5px 0 0 0' }}>
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '8px' }}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '8px' }}>
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '20px' }}
          >
            <i className="fas fa-sign-in-alt"></i> Sign In
          </button>

          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: '14px' }}>
              Don't have an account?{' '}
              <button
                type="button"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary-color)',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  fontSize: '14px',
                }}
                onClick={() => alert('Sign up functionality coming soon!')}
              >
                Sign up here
              </button>
            </p>
          </div>

          <hr style={{ margin: '20px 0' }} />

          <p style={{ fontSize: '12px', color: '#999', margin: 0, textAlign: 'center' }}>
            Demo credentials: demo@wellness.com / password123
          </p>
        </form>
      </div>
    </div>
  )
}
