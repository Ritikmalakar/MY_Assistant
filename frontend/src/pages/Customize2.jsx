
import axios from 'axios'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { serverUrl } from '../App'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { setUserData } from '../redux/userSlice'
import { IoArrowBack } from 'react-icons/io5'

function Customize2() {
  const { userData, image } = useSelector(state => state.user)
  const [assName, setAssName] = useState(userData?.assName || "")
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      setLoading(true)
      const result = await axios.post(`${serverUrl}/api/user/updateAss`, {
        image, assName
      }, { withCredentials: true })

      toast.success("Assistant created successfully!")
      dispatch(setUserData(result.data.user))
      navigate("/")
      setLoading(false)
    } catch (error) {
      setLoading(false)
      toast.error(error.response?.data?.message || "Something went wrong")
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 p-6">

      <button
        onClick={() => navigate("/customize")}
        className="text-white text-3xl mb-6 hover:text-gray-400 cursor-pointer"
      >
        <IoArrowBack />
      </button>

      <h1 className="text-3xl font-bold text-white text-center mb-8">
        Enter Your Assistant Name
      </h1>

      <div className="flex flex-col items-center gap-5">

        <input
          type='text'
          placeholder='enter assistant name'
          onChange={(e) => setAssName(e.target.value)}
          className="w-full max-w-md p-4 rounded-xl bg-gray-800 text-white border border-gray-600 outline-none focus:border-blue-500"
          value={assName}
        />

        {assName &&
          <button
            className="bg-white hover:bg-gray-200 text-black font-bold px-8 py-3 rounded-xl cursor-pointer"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Create Assistant....." : "Create Assistant"}
          </button>
        }

      </div>

    </div>
  )
}

export default Customize2
