import React from 'react'

const Card = (props) => {
    console.log(props.user);
    
  return (
    <div className='text-black inline-block p-6 text-center rounded-md border-amber-950 bg-blue-300 m-5'>
       <img className='ml-8 h-32 w-32 rounded-full mb-3' src={props.photu} alt="" />
        <h1 className='text-2xl font-semibold mb-4'>{props.username}</h1>
        <h2>{props.city},{props.age}</h2>
        <h2 className='text-blue-500'>{props.profession}</h2>
        <button className='mt-5 bg-emerald-700 text-white px-4 py-4 rounded font-medium'>Add Friend</button>
    </div>
  )
}

export default Card
