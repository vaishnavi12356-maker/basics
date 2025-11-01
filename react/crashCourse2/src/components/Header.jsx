import React from 'react';
import { Link } from 'react-router-dom';
const Header = () => {
  return (
    <div className='flex items-center justify-between px-10 text-white py-7 bg-emerald-600'>
      <h2 className='text-2xl'>Vaishnavi <input className='text-black bg-amber-100' type="text" /></h2>
      <div className='flex gap-10'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/product'>Product</Link>
        <Link to='/contact'>Contact</Link>
      </div>
    </div>
  )
}

export default Header
