
import React, { useEffect, useState, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../App'
import { setUserData } from '../redux/userSlice'
import { toast } from 'react-toastify'
import { HiMenu, HiX } from 'react-icons/hi'
import { FaMicrophone, FaRobot } from 'react-icons/fa'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'
import GetGeminiResponse from '../hooks/GetGeminiResponse'

function Home() {
  const { userData } = useSelector(state => state.user)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [showMenu, setShowMenu] = useState(false)
  const [listening, setListening] = useState(false)
  const [recognizedText, setRecognizedText] = useState('')
  const [response, setResponse] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isWakeMode, setIsWakeMode] = useState(false)

  const recognitionRef = useRef(null)
  const wakeModeRef = useRef(false)
  const activeRef = useRef(false)
  const speakingRef = useRef(false)
  const processingRef = useRef(false)

  const getResponse = GetGeminiResponse()

  // Text To Speech
  const speak = (text) => {
    if (!text) return

    window.speechSynthesis.cancel()

    speakingRef.current = true
    setIsSpeaking(true)

    const speech = new SpeechSynthesisUtterance(text)

    speech.lang = 'hi-IN'
    speech.rate = 1
    speech.pitch = 1
    speech.volume = 1

    speech.onend = () => {
      speakingRef.current = false
      setIsSpeaking(false)
      restartRecognition()
    }

    speech.onerror = () => {
      speakingRef.current = false
      setIsSpeaking(false)
      restartRecognition()
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (error) {
        console.log(error.message)
      }
    }

    window.speechSynthesis.speak(speech)
  }

  // Restart Microphone
  const restartRecognition = () => {
    if (
      activeRef.current &&
      recognitionRef.current &&
      !processingRef.current
    ) {
      try {
        recognitionRef.current.start()
      } catch (error) {
        console.log('Mic restart:', error.message)
      }
    }
  }

  // Website Open
  const openWebsite = (url) => {
    const newTab = window.open(url, '_blank')

    if (!newTab) {
      window.location.assign(url)
    }
  }

  // Gemini Action Handler
  const handleAction = (data) => {
    if (!data) {
      return 'Sorry, mujhe samajh nahi aaya.'
    }

    if (data.action === 'open_website') {
      const websites = {
        youtube: 'https://www.youtube.com',
        google: 'https://www.google.com',
        whatsapp: 'https://web.whatsapp.com',
        instagram: 'https://www.instagram.com',
        gmail: 'https://mail.google.com',
        facebook: 'https://www.facebook.com',
        github: 'https://github.com',
        chatgpt: 'https://chatgpt.com'
      }

      const target = data.target?.toLowerCase().trim()
      const url = websites[target]

      if (url) {
        openWebsite(url)
        return data.reply || `${target} open kar raha hoon.`
      }

      return 'Ye website mujhe nahi mili.'
    }

    if (data.action === 'google_search') {
      if (!data.query) return 'Kya search karna hai?'

      openWebsite(
        `https://www.google.com/search?q=${encodeURIComponent(data.query)}`
      )

      return data.reply || 'Google par search kar raha hoon.'
    }

    if (data.action === 'date_time') {
      const now = new Date()

      const date = now.toLocaleDateString('hi-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })

      const time = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      })

      return `Aaj ${date} hai aur abhi ${time} baj rahe hain.`
    }

    if (data.action === 'navigate') {
      if (data.target === 'customize') {
        navigate('/customize')
        return data.reply || 'Customize page open kar raha hoon.'
      }

      return 'Page nahi mila.'
    }

    if (data.action === 'weather') {
      const city = data.query || 'Indore'

      openWebsite(
        `https://www.google.com/search?q=${encodeURIComponent(city + ' weather')}`
      )

      return `${city} ka weather search kar raha hoon.`
    }

    if (data.action === 'chat') {
      return data.reply || 'Sorry, mujhe samajh nahi aaya.'
    }

    return 'Sorry, ye command available nahi hai.'
  }

  // Gemini Command
  const handleCommand = async (command) => {
    if (!command || processingRef.current) return

    processingRef.current = true

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (error) {
        console.log(error.message)
      }
    }

    try {
      setIsThinking(true)
      setIsSpeaking(false)
      setResponse('')

      const data = await getResponse(command)

      console.log('Gemini Response:', data)
      console.log('Gemini Result:', data?.result)

      const result = handleAction(data?.result)

      setResponse(result)
      speak(result)

    } catch (error) {
      console.log('Command Error:', error)

      const errorMessage = 'Sorry, kuch problem aa gayi.'

      setResponse(errorMessage)
      speak(errorMessage)

    } finally {
      setIsThinking(false)
      processingRef.current = false
    }
  }

  // Logout
  const handleLogout = async () => {
    activeRef.current = false
    window.speechSynthesis.cancel()

    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }

    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true
      })

      dispatch(setUserData(null))
      toast.success('Logout successfully!')
      navigate('/login')

    } catch (error) {
      toast.error('Logout failed')
      console.log(error)
    }
  }

  // Voice Recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      toast.error('Speech recognition not supported')
      return
    }

    if (!userData?.assistantName) return

    const recognition = new SpeechRecognition()

    recognitionRef.current = recognition

    recognition.continuous = true
    recognition.interimResults = false
    recognition.lang = 'en-IN'

    activeRef.current = true

    recognition.onstart = () => {
      setListening(true)
    }

    recognition.onresult = async (event) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript.trim()

      console.log('You said:', transcript)
      setRecognizedText(transcript)

      const assistantName = userData.assistantName.trim()
      const lowerTranscript = transcript.toLowerCase()
      const lowerAssistantName = assistantName.toLowerCase()

      if (lowerTranscript.includes(lowerAssistantName)) {
        wakeModeRef.current = true
        setIsWakeMode(true)

        const escapedName = lowerAssistantName.replace(
          /[.*+?^${}()|[\]\\]/g,
          '\\$&'
        )

        const command = transcript
          .replace(new RegExp(escapedName, 'i'), '')
          .replace(/^[\s,]+/, '')
          .trim()

        if (!command) {
          speak(`Yes, I am ${assistantName}. How can I help you?`)
          return
        }

        await handleCommand(command)
        return
      }

      if (wakeModeRef.current) {
        await handleCommand(transcript)
      }
    }

    recognition.onerror = (event) => {
      console.log('Speech Error:', event.error)
      setListening(false)
    }

    recognition.onend = () => {
      setListening(false)

      if (
        activeRef.current &&
        !speakingRef.current &&
        !processingRef.current
      ) {
        try {
          recognition.start()
        } catch (error) {
          console.log('Recognition restart:', error.message)
        }
      }
    }

    try {
      recognition.start()
    } catch (error) {
      console.log('Recognition start:', error.message)
    }

    return () => {
      activeRef.current = false

      recognition.onresult = null
      recognition.onend = null

      try {
        recognition.stop()
      } catch (error) {
        console.log(error.message)
      }

      window.speechSynthesis.cancel()
      recognitionRef.current = null
    }
  }, [userData?.assistantName, getResponse])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-blue-950 p-6 flex flex-col items-center justify-center relative overflow-hidden">

      {/* Background */}
      <div className="absolute w-80 h-80 bg-blue-600/20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-80 h-80 bg-purple-600/20 rounded-full blur-3xl bottom-10 right-10"></div>

      {/* Menu */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="text-white text-4xl hover:text-blue-400 transition"
        >
          {showMenu ? <HiX /> : <HiMenu />}
        </button>

        {showMenu && (
          <div className="absolute right-0 mt-3 w-52 bg-gray-800 border border-gray-700 rounded-xl shadow-xl p-2">

            <button
              onClick={() => {
                navigate('/customize')
                setShowMenu(false)
              }}
              className="w-full text-left px-4 py-3 text-white hover:bg-gray-700 rounded-lg"
            >
              Customize Assistant
            </button>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 text-red-400 hover:bg-gray-700 rounded-lg"
            >
              Logout
            </button>

          </div>
        )}
      </div>

      {/* Assistant Image */}
      <div className="relative z-10">
        <div
          className={`absolute inset-0 rounded-full blur-2xl transition-all duration-500 ${listening || isSpeaking || isThinking
              ? 'bg-blue-500/40 scale-110'
              : 'bg-purple-500/20'
            }`}
        ></div>

        <img
          src={userData?.assistantImage}
          alt="Assistant"
          className="relative w-64 md:w-80 h-auto max-h-[400px] object-contain rounded-2xl"
        />
      </div>

      {/* Assistant Name */}
      <h1 className="relative z-10 text-3xl font-bold text-white mt-8">
        {userData?.assistantName}
      </h1>

      {/* Status Card */}
      <div className="relative z-10 mt-6 w-full max-w-md bg-gray-800/70 border border-gray-700 rounded-2xl p-5 text-center shadow-2xl backdrop-blur-md">

        {isThinking && (
          <div className="flex flex-col items-center gap-3">
            <AiOutlineLoading3Quarters className="text-yellow-400 text-4xl animate-spin" />
            <p className="text-yellow-400 font-semibold">
              Thinking...
            </p>
            <p className="text-gray-400 text-sm">
              Gemini response generate kar raha hai
            </p>
          </div>
        )}

        {!isThinking && isSpeaking && (
          <div className="flex flex-col items-center gap-3">
            <FaRobot className="text-blue-400 text-4xl animate-bounce" />
            <p className="text-blue-400 font-semibold">
              Assistant Speaking...
            </p>
          </div>
        )}

        {!isThinking && !isSpeaking && listening && (
          <div className="flex flex-col items-center gap-3">
            <FaMicrophone className="text-green-400 text-4xl animate-pulse" />
            <p className="text-green-400 font-semibold">
              Listening...
            </p>
          </div>
        )}

        {!isThinking && !isSpeaking && !listening && (
          <p className="text-red-400 font-semibold">
            Microphone Stopped
          </p>
        )}

        <p className="text-gray-300 mt-4 text-sm">
          {isWakeMode
            ? 'Wake Mode: ON'
            : 'Say assistant name to activate'}
        </p>
      </div>

      {/* Recognized Text */}
      <div className="relative z-10 mt-5 w-full max-w-md text-center">
        <p className="text-gray-400 text-sm">
          You said:
        </p>

        <p className="text-cyan-400 font-medium mt-2">
          {recognizedText || 'Waiting for your voice...'}
        </p>
      </div>

      {/* Response */}
      {response && (
        <div className="relative z-10 mt-5 max-w-md w-full bg-gray-800/80 border border-gray-700 rounded-xl p-5">
          <h2 className="text-cyan-400 font-semibold mb-2">
            {userData?.assistantName}
          </h2>

          <p className="text-white">
            {response}
          </p>
        </div>
      )}

    </div>
  )
}

export default Home
