import React from 'react'
import plogo from '../assets/images.png'
import { useNavigate } from 'react-router-dom'


export default function Landing() {
    const navigate=useNavigate()
  return (
    <div className='flex justify-center'>
      <div className='felx flex-col '>
        <div className='pt-7 border-1 flex justify-center items-center ml-22 rounded-full font-bold mt-5 mr-22 bg-red-200'>
            <h1 className='mb-6'>Welcome to Mini Pay</h1>
        </div>
        <div className=' h-70'>
            <img className='h-110 w-130 pb-30' src={plogo} alt="" />
        </div>
        <div className='ml-40 border-1 '>
            <p>Create new account?</p>
        </div>
        <div className='border-1 ml-47 mt-4 mr-62 rounded-full bg-red-200 hover:bg-gray-400 '>
            <button className='pr-2 pl-4'onClick={()=>navigate('/signup')}>SingUp</button>
        </div>
        <div className=' mt-4 ml-38'>
            <p>Already have an account?</p>
        </div>
        <div className='border-1 mt-4 ml-47 mr-62 rounded-full bg-red-200  hover:bg-gray-400'>
            <button className='pr-2 pl-5'onClick={()=>navigate('/login')}>LogIn</button>
        </div>
      </div>
    </div>
  )
}
