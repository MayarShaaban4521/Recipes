import React from 'react'
import { Outlet } from 'react-router'
import Sidebar from '../components/Sidebar'

export default function Layout() {
  return (
    <div>
      <Sidebar/>
      <div className='sm:ml-72 m-5'> <Outlet/> </div>
    </div>
  )
}
