import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-emerald-950 flex py-5 px-10 items-center justify-between'>
      <h2 className='text-2xl text-amber-200'>Sheriyans</h2>
      <div className='flex gap-8 items-center text-amber-50'>
        <h4 className='text-xl'>About</h4>
        <h4 className='text-xl'>Contact</h4>
        <h4 className='text-xl'>Services</h4>
        <h4 className='text-xl'>Your Account</h4>
      </div>
    </nav>
  )
}

export default Navbar
