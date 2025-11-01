import React from 'react'
import { MdOutlineMessage } from "react-icons/md";

const Button = (props) => {
  return (
   <button className='bg-black text-white text-center h-[5vw] w-[35vw] flex items-center gap-2 border-2 border-black rounded-md px-5 py-3 whitespace-nowrap '>
    <MdOutlineMessage />
    {props.text}
   </button>
  )
}

export default Button
