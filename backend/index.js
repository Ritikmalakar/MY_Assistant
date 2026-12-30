
import express from 'express'
import dotenv from 'dotenv'
import { connectDb } from './config/db.js'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import cors from 'cors'

dotenv.config()

const app = express()

app.use(express.json())

app.use(cors({
  origin: "https://my-assistant-1-q1g8.onrender.com",
  credentials: true
}))

app.use(cookieParser())

app.use("/api/auth", authRoutes)
app.use('/api/user', userRoutes)


async function serverStart() {
  try {
    await connectDb()

    const PORT = process.env.PORT || 1111

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })

  } catch (error) {
    console.log("Server Error:", error)
  }
}

serverStart()
