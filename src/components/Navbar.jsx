import React from 'react'
import {useNavigate} from 'react-router-dom'
import plogo from '../assets/images.png'

export default function Navbar() {
    const navigat=useNavigate()
  return (
    <div className='flex-row flex justify-between shadow-xl p-4'>
        <img className='h-10 w-10' src={plogo} alt="Mini pay" />
        

        <span className='flex gap-10 mx-8'>
            <span className='hover:text-blue-400 cursor-pointer' onClick={()=>navigat('/signup')}>Sign Up</span>
            <span className='hover:text-blue-400 cursor-pointer' onClick={()=>navigat('/login')}>Log In</span>
        </span>
      
    </div>
  )
}
