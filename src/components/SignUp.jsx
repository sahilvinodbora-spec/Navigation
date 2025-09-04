import React from 'react'
import plogo from '../assets/images.png'
import { useNavigate } from 'react-router-dom'

export default function SignUp() {
    const navigate = useNavigate()
    return (
        <div>





            <div className=' flex-col flex items-center  md:flex  justify-center items-center  h-150  '>
                <div className='flex-col flex items-center justify-center bg-gray-100 md:flex  justify-center items-center mt-25  pb-20 w-120 h- mb-20'>
                    <p className='flex text-bold text-3xl font-sans'>Create a Account</p>
                    <input placeholder='Enter Mobile' className='text-gray-700 border-b-1 w-80 mt-10'></input>
                    <input placeholder='Enter Email (optional)' className='text-gray-700 border-b-1 w-80 mt-10'></input>
                    <input placeholder='Enter Password' className='text-gray-700 border-b-1 w-80 mt-10'></input>
                    <input placeholder='Confirm Password' className='text-gray-700 border-b-1 w-80 mt-10'></input>
                    <p className='flex  text-sm font-sans pt-10'>
                        I hearby confirm that I am above 18 years old.</p>

                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full mt-5">
                        Send verification OTP
                    </button>
                    <p className='flex  text-sm font-sans pt-5'>By creating this account, you agree to our
                        privacy policy
                        and
                        terms of use
                        .</p>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full mt-2">Sign Up</button>

                </div>
            </div>
            <div className='  ml-150 flex justify-center  bg-blue-300 mx-145 rounded-2xl  '>
                <span className="" >Already a user? </span>

                <span onClick={() => navigate('/login')} className='cursor-pointer'>Login with your Paytm account</span>
            </div>
        </div>
    )
}
