import React from 'react'
import '../../index.css' 

const Login = () => {
  return (
    <div className='w-screen h-screen flex items-center justify-center '>
     <div className='border-2 border-red-600'>
       <form action="" className='flex flex-col items-center justify-center'>
        <input type="text" placeholder='Enter the Email ' className='border-2 rounded-full border-red-600 bg-transparent outline-none px-[96px] py-3 text-xl placeholder:text-white' />
       </form>
     </div>
    </div>
  )
}

export default Login
