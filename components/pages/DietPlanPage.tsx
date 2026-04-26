'use client'

import { useState } from 'react'

export default function DietPlanPage() {
  const [meals, setMeals] = useState([
    {
      id: 1,
      type: 'Breakfast',
      time: '7:00 AM',
      completed: false,
      items: [
        {
          name: 'Warm Milk with Turmeric',
          portion: '250 ml',
          calories: 150,
        },
        {
          name: 'Whole Wheat Toast with Ghee',
          portion: '2 slices',
          calories: 200,
        },
        {
          name: 'Fresh Papaya',
          portion: '1 medium',
          calories: 60,
        },
      ],
      instructions:
        'Heat milk gently, add a pinch of turmeric and black pepper. Toast bread lightly and apply pure ghee.',
    },
    {
      id: 2,
      type: 'Mid-Morning Snack',
      time: '10:30 AM',
      completed: false,
      items: [
        {
          name: 'Coconut Water',
          portion: '200 ml',
          calories: 45,
        },
        {
          name: 'Dates',
          portion: '2 pieces',
          calories: 140,
        },
      ],
      instructions: 'Fresh coconut water with 2 natural dates for energy.',
    },
    {
      id: 3,
      type: 'Lunch',
      time: '1:00 PM',
      completed: false,
      items: [
        {
          name: 'Basmati Rice',
          portion: '1 cup cooked',
          calories: 250,
        },
        {
          name: 'Moong Dal Curry',
          portion: '1 cup',
          calories: 180,
        },
        {
          name: 'Seasonal Vegetables',
          portion: '1 cup',
          calories: 80,
        },
        {
          name: 'Cucumber Raita',
          portion: '0.5 cup',
          calories: 60,
        },
      ],
      instructions:
        'Cook moong dal until soft, prepare curry with minimal oil and spices. Serve with rice and fresh raita.',
    },
    {
      id: 4,
      type: 'Evening Snack',
      time: '4:00 PM',
      completed: false,
      items: [
        {
          name: 'Herbal Tea',
          portion: '1 cup',
          calories: 0,
        },
        {
          name: 'Rice Cakes',
          portion: '2 pieces',
          calories: 100,
        },
      ],
      instructions: 'Warm herbal tea (chamomile or ginger) with light rice cakes.',
    },
    {
      id: 5,
      type: 'Dinner',
      time: '7:00 PM',
      completed: false,
      items: [
        {
          name: 'Quinoa',
          portion: '0.75 cup cooked',
          calories: 220,
        },
        {
          name: 'Steamed Broccoli',
          portion: '1 cup',
          calories: 55,
        },
        {
          name: 'Grilled Chicken Breast',
          portion: '100g',
          calories: 165,
        },
        {
          name: 'Olive Oil Dressing',
          portion: '1 tbsp',
          calories: 120,
        },
      ],
      instructions:
        'Steam broccoli lightly. Grill chicken with minimal oil and herbs. Serve with quinoa drizzled with olive oil.',
    },
  ])

  const toggleMealCompletion = (id: number) => {
    setMeals((prevMeals) =>
      prevMeals.map((meal) =>
        meal.id === id ? { ...meal, completed: !meal.completed } : meal
      )
    )
  }

  const completedMeals = meals.filter((meal) => meal.completed).length
  const progressPercentage = Math.round((completedMeals / meals.length) * 100)

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: 'var(--primary-dark)' }}>
        Today's Diet Plan
      </h2>

      <div className="meal-card" style={{ marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '10px' }}>Daily Progress</h3>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
          {completedMeals} of {meals.length} meals completed ({progressPercentage}%)
        </p>
      </div>

      <div id="meals">
        {meals.map((meal) => (
          <div key={meal.id} className="meal-card">
            <div className="meal-header">
              <div>
                <div className="meal-title">{meal.type}</div>
                <div className="meal-info">{meal.time}</div>
              </div>
              <button
                className={`check-btn ${meal.completed ? 'done' : ''}`}
                onClick={() => toggleMealCompletion(meal.id)}
              >
                <i
                  className={`fas ${
                    meal.completed ? 'fa-check' : 'fa-check-circle'
                  }`}
                ></i>
                {meal.completed ? 'Done' : 'Mark Complete'}
              </button>
            </div>

            {meal.items.map((item, idx) => (
              <div key={idx} className="portion">
                <strong>{item.name}</strong>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                  Portion: {item.portion} • Calories: {item.calories} cal
                </div>
              </div>
            ))}

            <div className="instructions">
              <strong>Instructions:</strong>
              <p style={{ marginTop: '8px', marginBottom: 0 }}>
                {meal.instructions}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        id="progressFill"
        className="progress-fill"
        style={{ display: 'none' }}
      ></div>
    </div>
  )
}
