import React, { useState } from 'react'

const Products = ({naam,data}) => {
    const [a,b] = useState(false);
  return (
    <div className='text-white w-full h-60 bg-zinc-800'>
      <h1>{naam}</h1>
      <h1>{data.name}</h1>
      <h2 className={`${a=== false ? "text-red-600":"text-blue-600"}`}>{a===false ? "hello":"hey"}</h2>
      {/* //conditional rendering */}
      <button onClick={()=>b(!a)}>change</button>
    </div>
  )
}

export default Products;
