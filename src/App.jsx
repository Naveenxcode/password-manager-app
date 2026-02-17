import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager' 

function App() {
    

  return (
    <>
      <Navbar/>
      <Manager/>
    </>
    // <div className='flex justify-center items-center min-h-screen bg-black'>
    //   <p className='font-bold text-5xl italic text-orange-200 pl-10'>This is Naveen web page</p>
    // </div>
  )
}

export default App
