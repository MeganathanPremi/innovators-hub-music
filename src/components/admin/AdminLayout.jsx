import React from 'react'
import AdminSidebar from './AdminSidebar'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <div className='bg-blue-800 min-h-[calc(100vh-70px)] flex '>
        <AdminSidebar/>
        <Outlet/>
      
    </div>
  )
}

export default AdminLayout
