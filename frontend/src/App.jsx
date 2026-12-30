
import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import GetUserData from './hooks/GetUserData'
import { useSelector } from 'react-redux'
import Customize from './pages/Customize'
import Customize2 from './pages/Customize2'

export const serverUrl = "https://my-assistant-bv0y.onrender.com"

function App() {
  const { userData, isLoading } = useSelector(state => state.user)

  if (isLoading) {
    return (
      <>
        <GetUserData />
        <div className="min-h-screen bg-gray-950 flex items-center justify-center">
          <h1 className="text-white text-xl">Loading...</h1>
        </div>
      </>
    )
  }

  return (
    <>
      <GetUserData />

      <Routes>
        <Route
          path='/'
          element={
            !userData ? <Navigate to="/login" /> :
              userData?.assistantImage && userData?.assistantName
                ? <Home />
                : <Navigate to="/customize" />
          }
        />

        <Route
          path='/register'
          element={!userData ? <SignUp /> : <Navigate to="/" />}
        />

        <Route
          path='/login'
          element={!userData ? <SignIn /> : <Navigate to="/" />}
        />

        <Route
          path='/customize'
          element={userData ? <Customize /> : <Navigate to="/login" />}
        />

        <Route
          path='/customize2'
          element={userData ? <Customize2 /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  )
}

export default App
