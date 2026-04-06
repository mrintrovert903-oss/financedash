import React from 'react'
import { useApp } from '../Context/AppContext'
import {Bar,BarChart,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts"

const Charts = () => {
    const {transactions} = useApp()
    const data = transactions.map(t=>(
        {
            name:t.category,
            amount:t.amount
        }
    ))
    return (
    <div className='w-full h-72 my-10'>
        <ResponsiveContainer>
            <BarChart data={data}>
                <XAxis dataKey="name"/>
                <YAxis/>
                <Tooltip/>
                <Bar dataKey="amount" fill="#005cbd"/>
            </BarChart>
        </ResponsiveContainer>
    </div>
  )
}

export default Charts