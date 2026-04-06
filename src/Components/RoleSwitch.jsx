import React from 'react'
import { useApp } from '../Context/AppContext'
const RoleSwitch = () => {
     const { role, setRole } = useApp()

  return (
    <div className="mb-4 justify-end flex items-center">
      <label className="mr-2 font-medium text-base">Role:</label>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 "
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  )
}

export default RoleSwitch