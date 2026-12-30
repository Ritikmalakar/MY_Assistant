
import React, { useState } from 'react'
import bg from '../assets/ai.png'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../App'
import { IoEye, IoEyeOff } from "react-icons/io5"
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function SignUp() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setshowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const handleRegister = async () => {
    try {

      if (!name || !email || !password) {
        return toast.error("All fields are required")
      }

      setLoading(true)

      const result = await axios.post(
        `${serverUrl}/api/auth/register`,
        {
          name,
          email,
          password
        },
        {
          withCredentials: true
        }
      )

      toast.success(result.data.message || "Registration successful!")
      dispatch(setUserData(result.data.user))
      navigate("/")



    } catch (error) {

      console.log("Register Error:", error)

      toast.error(
        error.response?.data?.message || "Registration failed"
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-[#020817] flex justify-center items-center overflow-hidden px-4 py-8">

      <img
        src={bg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-contain"
      />

      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl bg-black/30 backdrop-blur-sm border border-white/20 shadow-2xl">

        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Sign up to get started
        </p>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 outline-none focus:border-blue-500 placeholder-gray-300"
          />

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 outline-none focus:border-blue-500 placeholder-gray-300"
          />

          <div className="relative">

            <input
              type={showPass ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 pr-12 rounded-lg bg-white/10 text-white border border-white/20 outline-none focus:border-blue-500 placeholder-gray-300"
            />

            <button
              type="button"
              onClick={() => setshowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white cursor-pointer"
            >
              {showPass ? <IoEyeOff size={24} /> : <IoEye size={24} />}
            </button>

          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-black hover:bg-gray-900 disabled:opacity-50 text-white font-semibold p-3 rounded-lg transition duration-300 border border-white/20"
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </div>

        <p className="text-gray-300 text-center mt-6">
          Already have an account?

          <span
            className="text-blue-400 cursor-pointer ml-2 hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>

      </div>

    </div>
  )
}

export default SignUp
