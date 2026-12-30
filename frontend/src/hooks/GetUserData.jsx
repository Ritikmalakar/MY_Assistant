
import React, { useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setUserData, setIsLoading } from '../redux/userSlice'

function GetUserData() {
  const dispatch = useDispatch()

  const getUserData = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/getUser`, {
        withCredentials: true
      })

      console.log(result.data)

      dispatch(setUserData(result.data.user))

    } catch (error) {
      console.log(error)
      dispatch(setUserData(null))

    } finally {
      dispatch(setIsLoading(false))
    }
  }

  useEffect(() => {
    getUserData()
  }, [dispatch])

  return null
}

export default GetUserData
