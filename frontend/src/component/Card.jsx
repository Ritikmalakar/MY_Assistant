import React from 'react'
import { useDispatch } from 'react-redux'
import { setImage } from '../redux/userSlice'

function Card({ image }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl p-4 
                    hover:border-blue-500 hover:scale-105 transition-all duration-300 
                    cursor-pointer shadow-lg">

      <div
        className="w-full h-48 flex items-center justify-center bg-white rounded-xl overflow-hidden"
        onClick={() => dispatch(setImage(image))}
      >
        <img
          src={image}
          alt="AI Assistant"
          className="w-full h-full object-contain"
        />
      </div>


    </div>
  )
}

export default Card