import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import SignUp from './components/SignUp'
import Login from './components/Login'
import Landing from './components/Landing'

export default function App() {
  return (
    <div>
     
      
     
      <BrowserRouter>
      <Navbar/>
      <Landing/>
       
        <Routes>
            <Route path='/signup' element={<SignUp/>}/>
            <Route path='/login' element={<Login/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
