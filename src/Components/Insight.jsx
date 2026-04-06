import React from 'react'
import { useApp } from '../Context/AppContext'

const Insights = () => {
  const { transactions } = useApp()

  const expenses = transactions.filter(t => t.type === "expense")

  const highest = expenses.reduce(
    (max, t) => (t.amount > max.amount ? t : max),
    expenses[0] || {}
  )

  return (
    <div className="p-4 bg-gray-100 mt-4 rounded">
      <h2 className="font-bold mb-2">Insights</h2>

      {highest?.category ? (
        <p className='text-gray-700 font-medium'>
          Highest spending: {highest.category} (₹{highest.amount})
        </p>
      ) : (
        <p>No data available</p>
      )}
    </div>
  )
}

export default Insights