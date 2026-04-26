'use client'

import { useState } from 'react'

interface DietPlan {
  id: number
  title: string
  description: string
  startDate: string
  endDate: string
  status: 'Active' | 'Completed' | 'Archived'
  meals: number
  duration: string
}

export default function MyDietPlansPage() {
  const [plans, setPlans] = useState<DietPlan[]>([
    {
      id: 1,
      title: 'Spring Weight Management',
      description: 'Balanced meal plan focused on weight loss and energy',
      startDate: '2024-03-01',
      endDate: '2024-05-31',
      status: 'Active',
      meals: 5,
      duration: '3 months',
    },
    {
      id: 2,
      title: 'Winter Wellness Plan',
      description: 'Warming foods and immunity-boosting ingredients',
      startDate: '2024-01-01',
      endDate: '2024-02-29',
      status: 'Completed',
      meals: 5,
      duration: '2 months',
    },
    {
      id: 3,
      title: 'Detox & Renewal',
      description: 'Light, nutrient-dense plan for cleansing',
      startDate: '2023-12-01',
      endDate: '2023-12-31',
      status: 'Completed',
      meals: 4,
      duration: '1 month',
    },
  ])

  const [selectedFilter, setSelectedFilter] = useState('all')
  const [showShoppingList, setShowShoppingList] = useState(false)

  const filteredPlans =
    selectedFilter === 'all'
      ? plans
      : plans.filter((plan) => plan.status.toLowerCase() === selectedFilter)

  const shoppingItems = [
    {
      category: 'Vegetables',
      items: [
        { name: 'Spinach', quantity: '500g' },
        { name: 'Broccoli', quantity: '1kg' },
        { name: 'Carrots', quantity: '1kg' },
        { name: 'Tomatoes', quantity: '1kg' },
      ],
    },
    {
      category: 'Grains',
      items: [
        { name: 'Basmati Rice', quantity: '2kg' },
        { name: 'Wheat Flour', quantity: '1kg' },
        { name: 'Oats', quantity: '500g' },
        { name: 'Quinoa', quantity: '500g' },
      ],
    },
    {
      category: 'Proteins',
      items: [
        { name: 'Moong Dal', quantity: '1kg' },
        { name: 'Chickpeas', quantity: '500g' },
        { name: 'Chicken Breast', quantity: '1kg' },
        { name: 'Eggs', quantity: '12 pieces' },
      ],
    },
    {
      category: 'Dairy & Others',
      items: [
        { name: 'Milk', quantity: '2L' },
        { name: 'Yogurt', quantity: '500ml' },
        { name: 'Ghee', quantity: '250ml' },
        { name: 'Olive Oil', quantity: '500ml' },
      ],
    },
  ]

  return (
    <div className="container">
      <div className="main-layout">
        <div className="sidebar">
          <div className="sidebar-section">
            <h3>
              <i className="fas fa-filter"></i> Filter
            </h3>
            <div className="filter-options">
              {['all', 'active', 'completed', 'archived'].map((filter) => (
                <button
                  key={filter}
                  className={`filter-btn ${
                    selectedFilter === filter ? 'active' : ''
                  }`}
                  onClick={() => setSelectedFilter(filter)}
                >
                  <i
                    className={`fas ${
                      filter === 'all'
                        ? 'fa-list'
                        : filter === 'active'
                          ? 'fa-check-circle'
                          : filter === 'completed'
                            ? 'fa-archive'
                            : 'fa-clock'
                    }`}
                  ></i>
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>
              <i className="fas fa-calendar"></i> Date Range
            </h3>
            <div className="date-range">
              <input type="date" className="date-input" />
              <input type="date" className="date-input" />
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div className="content-header">
            <h2>My Diet Plans</h2>
            <div className="action-buttons">
              <button
                className="btn btn-primary"
                onClick={() => setShowShoppingList(!showShoppingList)}
              >
                <i className="fas fa-shopping-cart"></i> Shopping List
              </button>
            </div>
          </div>

          {showShoppingList && (
            <div className="shopping-list-section">
              <div className="section-header">
                <h3>
                  <i className="fas fa-shopping-bag"></i> Shopping List
                </h3>
              </div>

              <div className="shopping-list">
                {shoppingItems.map((category, idx) => (
                  <div key={idx} className="category-section">
                    <div className="category-title">
                      <i className="fas fa-leaf"></i> {category.category}
                    </div>
                    <ul className="category-items">
                      {category.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="category-item">
                          <input
                            type="checkbox"
                            className="item-checkbox"
                          />
                          <span className="item-name">{item.name}</span>
                          <span className="item-quantity">{item.quantity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div
                className="export-options"
                style={{ marginTop: '30px' }}
              >
                <h3 style={{ marginBottom: '15px' }}>Export Options</h3>
                <div className="export-buttons">
                  <button className="export-btn">
                    <div className="export-icon">
                      <i className="fas fa-file-pdf"></i>
                    </div>
                    <div className="export-label">Export as PDF</div>
                  </button>
                  <button className="export-btn">
                    <div className="export-icon">
                      <i className="fas fa-file-excel"></i>
                    </div>
                    <div className="export-label">Export as Excel</div>
                  </button>
                  <button className="export-btn">
                    <div className="export-icon">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div className="export-label">Email List</div>
                  </button>
                  <button className="export-btn">
                    <div className="export-icon">
                      <i className="fas fa-print"></i>
                    </div>
                    <div className="export-label">Print</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="plans-grid">
            {filteredPlans.map((plan) => (
              <div key={plan.id} className="plan-card">
                <div className="plan-card-header">
                  <div
                    className="plan-status"
                    style={{
                      backgroundColor:
                        plan.status === 'Active'
                          ? '#DCFCE7'
                          : '#FEF3C7',
                      color:
                        plan.status === 'Active' ? '#16A34A' : '#D97706',
                    }}
                  >
                    {plan.status}
                  </div>
                  <div className="plan-icon">
                    <i className="fas fa-utensils"></i>
                  </div>
                  <h3 className="plan-title">{plan.title}</h3>
                  <p className="plan-description">{plan.description}</p>
                </div>

                <div style={{ padding: '0 25px' }}>
                  <div className="plan-dates">
                    <i className="fas fa-calendar-alt"></i>
                    {plan.startDate} to {plan.endDate}
                  </div>
                  <div className="plan-stats">
                    <div className="stat-item">
                      <div className="stat-label">Meals/Day</div>
                      <div className="stat-value">{plan.meals}</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-label">Duration</div>
                      <div className="stat-value">{plan.duration}</div>
                    </div>
                  </div>
                </div>

                <div className="plan-card-footer">
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                  >
                    <i className="fas fa-eye"></i> View Plan
                  </button>
                  <button
                    className="btn btn-secondary"
                    style={{
                      flex: 1,
                      background: 'rgba(46, 125, 50, 0.1)',
                      color: 'var(--primary-color)',
                    }}
                  >
                    <i className="fas fa-download"></i> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
