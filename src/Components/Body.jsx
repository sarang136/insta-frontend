import React from 'react'
import Navbar from './Navbar'
import { Outlet, useLocation } from 'react-router-dom'

const Body = () => {
  const location = useLocation();
  return (
    <div>
      {
        location.pathname === "/timeline" && (
          <Navbar/>
        )
      }
        <Outlet/>
    </div>
  )
}

export default Body