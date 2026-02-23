import React from 'react'
import UserSideBar from './UserSideBar'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
  return (
    <div className='bg-blue-800 h-[calc(100vh-70px)] flex '>
        <UserSideBar/>
        <Outlet/>
      
    </div>
  )
}

export default UserLayout
