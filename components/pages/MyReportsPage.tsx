'use client'

import React from "react"

import { useState } from 'react'

interface Report {
  id: number
  title: string
  type: 'Health' | 'Progress' | 'Nutrition'
  date: string
  generatedBy: string
  fileSize: string
}

export default function MyReportsPage() {
  const [reports, setReports] = useState<Report[]>([
    {
      id: 1,
      title: 'Monthly Health Report - March 2024',
      type: 'Health',
      date: '2024-03-31',
      generatedBy: 'Dr. Sarah Johnson',
      fileSize: '2.4 MB',
    },
    {
      id: 2,
      title: 'Progress Summary Q1 2024',
      type: 'Progress',
      date: '2024-03-25',
      generatedBy: 'System Generated',
      fileSize: '1.8 MB',
    },
    {
      id: 3,
      title: 'Nutritional Analysis Report',
      type: 'Nutrition',
      date: '2024-03-20',
      generatedBy: 'Dr. Rajesh Kumar',
      fileSize: '3.1 MB',
    },
    {
      id: 4,
      title: 'Monthly Health Report - February 2024',
      type: 'Health',
      date: '2024-02-29',
      generatedBy: 'Dr. Sarah Johnson',
      fileSize: '2.2 MB',
    },
    {
      id: 5,
      title: 'Quarterly Assessment Report',
      type: 'Progress',
      date: '2024-02-15',
      generatedBy: 'System Generated',
      fileSize: '2.5 MB',
    },
  ])

  const [selectedType, setSelectedType] = useState('all')
  const [showGenerateForm, setShowGenerateForm] = useState(false)
  const [reportType, setReportType] = useState('Health')

  const filteredReports =
    selectedType === 'all'
      ? reports
      : reports.filter((report) => report.type === selectedType)

  const generateReport = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`${reportType} report generation initiated!`)
    setShowGenerateForm(false)
  }

  const downloadReport = (id: number) => {
    const report = reports.find((r) => r.id === id)
    alert(`Downloading ${report?.title}`)
  }

  const shareReport = (id: number) => {
    const report = reports.find((r) => r.id === id)
    alert(`Share link generated for ${report?.title}`)
  }

  const deleteReport = (id: number) => {
    setReports(reports.filter((r) => r.id !== id))
    alert('Report deleted successfully!')
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Health':
        return { bg: '#DBEAFE', text: '#2563EB' }
      case 'Progress':
        return { bg: '#DCFCE7', text: '#16A34A' }
      case 'Nutrition':
        return { bg: '#FEF3C7', text: '#D97706' }
      default:
        return { bg: '#E5E7EB', text: '#6B7280' }
    }
  }

  return (
    <div className="container">
      <div className="content-header" style={{ marginBottom: '30px' }}>
        <h2 style={{ margin: 0 }}>My Reports</h2>
        <div className="action-buttons">
          <button
            className="btn btn-primary"
            onClick={() => setShowGenerateForm(!showGenerateForm)}
          >
            <i className="fas fa-plus"></i> Generate Report
          </button>
        </div>
      </div>

      {showGenerateForm && (
        <div className="section" style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Generate New Report</h3>
          <form onSubmit={generateReport}>
            <div className="form-grid">
              <div>
                <label htmlFor="reportType">Report Type</label>
                <select
                  id="reportType"
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                >
                  <option>Health</option>
                  <option>Progress</option>
                  <option>Nutrition</option>
                </select>
              </div>
              <div>
                <label htmlFor="startDate">Start Date</label>
                <input type="date" id="startDate" />
              </div>
              <div>
                <label htmlFor="endDate">End Date</label>
                <input type="date" id="endDate" />
              </div>
            </div>
            <button type="submit" className="submit-btn" style={{ marginTop: '20px' }}>
              <i className="fas fa-file-pdf"></i> Generate PDF Report
            </button>
          </form>
        </div>
      )}

      <div style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
        {['all', 'Health', 'Progress', 'Nutrition'].map((type) => (
          <button
            key={type}
            className={`filter-btn ${selectedType === type ? 'active' : ''}`}
            onClick={() => setSelectedType(type)}
            style={{
              padding: '10px 16px',
              borderRadius: '20px',
              border: '1px solid #E5E7EB',
              background: selectedType === type ? 'var(--primary-color)' : 'white',
              color: selectedType === type ? 'white' : 'var(--dark-text)',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'all 0.3s ease',
            }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <div className="reports-grid">
        {filteredReports.map((report) => {
          const typeColor = getTypeColor(report.type)
          return (
            <div key={report.id} className="report-card">
              <div className="report-card-header">
                <div
                  className="report-type"
                  style={{
                    backgroundColor: typeColor.bg,
                    color: typeColor.text,
                  }}
                >
                  {report.type}
                </div>
                <h3 style={{ color: 'var(--primary-dark)', marginBottom: '15px' }}>
                  {report.title}
                </h3>
                <p
                  style={{
                    color: 'var(--light-text)',
                    fontSize: '14px',
                    margin: '0 0 15px 0',
                  }}
                >
                  <i className="fas fa-calendar"></i> Generated: {report.date}
                </p>
                <p
                  style={{
                    color: 'var(--light-text)',
                    fontSize: '14px',
                    margin: 0,
                  }}
                >
                  <i className="fas fa-user-md"></i> By: {report.generatedBy}
                </p>
              </div>

              <div style={{ padding: '20px 25px', color: '#999', fontSize: '12px' }}>
                <i className="fas fa-file"></i> {report.fileSize}
              </div>

              <div className="report-card-footer">
                <button
                  className="btn btn-primary"
                  onClick={() => downloadReport(report.id)}
                  style={{ flex: 1 }}
                >
                  <i className="fas fa-download"></i> Download
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => shareReport(report.id)}
                  style={{
                    flex: 1,
                    background: 'rgba(46, 125, 50, 0.1)',
                    color: 'var(--primary-color)',
                  }}
                >
                  <i className="fas fa-share"></i> Share
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteReport(report.id)}
                  style={{ marginLeft: '10px' }}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {filteredReports.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#999',
          }}
        >
          <i
            className="fas fa-file-alt"
            style={{ fontSize: '3rem', marginBottom: '20px', display: 'block' }}
          ></i>
          <h3>No reports found</h3>
          <p>Generate your first report or change the filter selection</p>
        </div>
      )}
    </div>
  )
}
