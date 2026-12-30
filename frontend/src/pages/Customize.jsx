import React, { useState } from 'react'
import Card from '../component/Card'

import image1 from '../assets/image1.png'
import image2 from '../assets/image2.png'
import image3 from '../assets/image3.png'
import image4 from '../assets/image4.png'
import image5 from '../assets/image5.png'
import { useNavigate } from 'react-router-dom'
import { IoArrowBack } from 'react-icons/io5'

function Customize() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-950 p-6">

      <button
        onClick={() => navigate("/")}
        className="text-white text-3xl mb-6 hover:text-gray-400 cursor-pointer"
      >
        <IoArrowBack />
      </button>

      <h1 className="text-3xl font-bold text-white text-center mb-8">
        select your assistant
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

        <Card image={image1} />
        <Card image={image2} />
        <Card image={image3} />
        <Card image={image4} />
        <Card image={image5} />

      </div>

      <button
        onClick={() => navigate("/customize2")}
        className="mt-8 block mx-auto bg-white hover:bg-gray-200 text-black font-bold px-8 py-3 rounded-xl cursor-pointer"
      >
        Next
      </button>

    </div>
  )
}

export default Customize