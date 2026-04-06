import React from 'react'
import {useApp} from "../Context/AppContext"
const Filters = () => {
    const {filter,setFilter} = useApp();
  return (
    <div className='border'>
        <input
            type="text"
            placeholder='Search Category...'
            value={filter}
            onChange={(e)=>setFilter(e.target.value)}
            className="border p-1.5 px-5 w-full rounded-lg"
        />
    </div>
  )
}

export default Filters