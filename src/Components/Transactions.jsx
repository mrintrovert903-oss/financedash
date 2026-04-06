import React, { useState } from 'react'
import { useApp } from '../Context/AppContext'

const Transactions = () => {
  const { transactions, filter, role, addTransactionID, editTranscationID, deleteTransactionID } = useApp()

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    date: "",
    category: "",
    amount: "",
    type: "expense"
  })

  const [edit, setEdit] = useState(null)
  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  )

  // const handleAdd = () => {
  //   if (!form.date || !form.category || !form.amount) return

  //   addTransactionID({
  //     ...form,
  //     amount: Number(form.amount)
  //   })

  //   setForm({ date: "", category: "", amount: "", type: "expense" })
  //   setShowForm(false)
  // }

  const handleSave = () => {
    if(!form.date || !form.category || !form.amount) return
    if(edit){
      editTranscationID({
        ...form,id: edit,amount: Number(form.amount)
      })
    }
    else{
      addTransactionID({
        ...form,amount: Number(form.amount)
      })
    }

    setForm({date:"",category:"", amount:"", type:"expense"})
    setEdit(null)
    setShowForm(false)
  }
  return (
    <div className='my-10'>
      <h2 className='text-gray-800 font-medium my-2'>Transactions</h2>

      {role === "admin" && (
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#005cbd] rounded-md text-white px-3 py-1 mb-2"
        >
          {showForm ? "Close" : "Add Transaction"}
        </button>
      )}

      {showForm && (
        <div className="border p-3 mb-3 space-y-2">
          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            className="border p-1 w-full"
          />

          <input
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
            className="border p-1 w-full"
          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
            className="border p-1 w-full"
          />

          <select
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
            className="border p-1 w-full"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-3 py-1"
          >
            {edit ? "Update" : "Save"}
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <p>No transactions found</p>
      ) : (
        filtered.map(t => (
          <div key={t.id} className="flex justify-between border-b py-2 px-2">
            <span>{t.date}</span>
            <span>{t.category}</span>

            <span className={t.type === "income" ? "text-[#00bd5c]" : "text-[#BD0500]"}>
              ₹{t.amount}
            </span>

            {role === "admin" && (
              <>
              <button
                onClick={()=>{
                  setForm(t)
                  setEdit(t.id)
                  setShowForm(true)
                }}
                className='text-[#005cbd] mr-2'>
                  Edit
                </button>
              
              <button
                onClick={() => deleteTransactionID(t.id)}
                className="text-[#BD0500]"
              >
                Delete
              </button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Transactions