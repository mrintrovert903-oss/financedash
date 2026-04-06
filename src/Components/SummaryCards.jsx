import React from 'react';
import {useApp} from "../Context/AppContext"
const SummaryCards = () => {
    const {transactions} = useApp()

    const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0)

    const expense = transactions.filter(t=>t.type==="expense").reduce((a,b)=>a+b.amount,0)

    const bal = income - expense

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card title="Balance" value={bal} />
      <Card title="Income" value={income} />
      <Card title="Expenses" value={expense} />
    </div>
  )
}

const Card = ({ title, value }) => (
  <div className="px-4 py-8 bg-white shadow rounded">
    <h2>{title}</h2>
    <p className="text-xl font-bold">₹{value}</p>
  </div>
)

export default SummaryCards;
