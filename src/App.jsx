import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Login from './Pages/Login'
import Body from './Components/Body'
import Core from './Pages/Core'
import { useDispatch } from 'react-redux'
import { getUser } from './redux/userSlice'
import axios from 'axios'
import MyProfile from './Pages/MyProfile'
import UpdateProfile from './Pages/UpdateProfile'
import ViewProfile from './Pages/ViewProfile'
import MyConnections from './Components/MyConnections'
import NewConnections from './Pages/NewConnections'
import ConnectionsProfile from './Pages/ConnectionsProfile'
import TimeLine from './Components/TimeLine'
import MyFullProfile from './Components/MyFullProfile'
import { ToastContainer } from 'react-toastify'

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const getUserData = async () => {
    try {
      const response = await axios.get('https://insta-backend-k0i9.onrender.com/getmy-profile', {
        withCredentials: true
      })
      console.log(response)
      dispatch(getUser(response.data))
    } catch (error) {
      const status = error?.response?.status;
      if (status && status !== 200) navigate('/');
    }
  }

  useEffect(() => {
    getUserData();
  }, [])


  return (
    <>
    <ToastContainer />
      <Routes>
        <Route path='/' element={<Body />} >
          <Route path='/' element={<Login />} />
          <Route path='/core' element={<Core />} />
          <Route path='/update-my-profile' element={<UpdateProfile />} />
          <Route path='/view-profile' element={<ViewProfile />} />
          <Route path='/my-connections' element = {<MyConnections/>}/>
          <Route path='/new-connections' element = {<NewConnections/>}/>
          <Route path='/connections-profile' element = {<ConnectionsProfile/>}/>
          <Route path='/timeline' element= {<TimeLine/>} />
          <Route path='/my-pf' element= {<MyFullProfile/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
