import React from 'react'
import plogo from '../assets/images.png'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  return (
    <div>
      <div>
        <div className='flex-col ml-150 mt-10 px-5 py-3 w-90 h-130 flex items-center bg-gray-200 '>
          <div className=' flex-col flex gap-5 m-5  p-5'>
            <p className='flex text-bold text-3xl font-sans'>Login with your Paytm account</p>
            <div>
              <input placeholder='Enter Mobile OR Email' className='text-gray-700 border-b-1 w-80 mt-10'></input>
            </div>
            <div>
              <input placeholder='Password' className='text-gray-700 border-b-1 w-80 mt-10'></input>
            </div>
            <p className='flex  text-sm font-sans pt-3'>
              PLEASE NOTE: Paytm and Paytm for Business Dashboard password are same.</p>
            <button className=' bg-blue-500 text-white  text-center p-3 rounded-[1vw] cursor-pointer w-30 ml-22'>Log in</button>
            <p className='flex  text-sm font-sans pt-2'>By creating this account, you agree to our
              privacy policy
              and
              terms of use
              .</p>
          </div>
        </div>
        <div className='flex justify-center  bg-blue-300 ml-160 mr-150 rounded-2xl mt-2 pl-2 '>
          <span className="" >New to Paytm? </span>

          <span onClick={() => navigate('/signup')} className='cursor-pointer'>Create an account</span>
        </div>
      </div>
    </div>
  )
}
