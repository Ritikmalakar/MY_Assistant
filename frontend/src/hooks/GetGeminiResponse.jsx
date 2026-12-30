
import axios from 'axios'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { useCallback } from 'react'
import { setGeminiRes } from '../redux/userSlice'

function GetGeminiResponse() {

  const dispatch = useDispatch()

  const getResponse = useCallback(async (prompt) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/user/command`,
        { prompt },
        { withCredentials: true }
      )

      dispatch(setGeminiRes(result.data))

      return result.data

    } catch (error) {
      console.log("Gemini Error:", error.response?.data || error.message)
      throw error
    }
  }, [dispatch])

  return getResponse
}

export default GetGeminiResponse
