import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='flex items-center justify-between bg-amber-200 text-black m-3 px-4 py-3 text-xl font-bold rounded'>
        <h2>Info Area</h2>
        <input type="text" placeholder='Enter your name' />
        <div className='flex gap-3 items-center justify-between'>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/service'>Service</Link>
            <Link to='/contact'>Contact</Link>
        </div>
    </nav>
  )
}

export default Navbar