// import React from 'react'
// import '../App.css'
// import '../index.css'
// const Hero = () => {
//   return (
//     <>
      
//       <div className='font-poppins mt-96'>
//         <h1 className='text-6xl font-bold'>CONTACT US</h1>
//         <p className='text-1xl font-medium text-gray-600'>LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU! WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT , YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE, EMAIL, OR SOCIAL MEDIA. </p>
//       </div>
//       {/* para */}

//       <div className='flex gap-20'>
//         <div>
            
//                 <div className='black flex gap-4'>
//                     <div className='buttons-black'>
                        
//                         <button className='text-white bg-black rounded-md'><img src="../o.png" alt="" className='inline-flex' />VIA SUPPORT CHAT</button>
//                     </div>
//                     <div>
                        
//                          <button className='text-white bg-black rounded-md' > <img src="../m.png" alt=""className='inline-flex' />VIA CALL</button>
//                     </div>
                   
//                 </div>
//                 <div>
//                         <button className='text-black border-black border-2 rounded-md'><img src="../o.png" alt="" className='inline-flex fill-black' />VIA SUPPORT CHAT</button>
//                 </div>

//                 <div>
//                     <form action="post">
//                         <input type="text"/>
//                         <input type="text" name="" id="" />
//                         <input type="text" />

//                         <button className='bg-black text-white text-center'>Submit</button>
//                     </form>
//                 </div>

//         </div>

        
//         <div>
//             <img src="../Service 24_7-pana 1.png" alt="" />
//         </div>

//       </div>
//     </>
//   )
// }

// export default Hero
import React, { useState } from 'react'
import Button from './Button'
import ContactForm from './ContactForm'

const Hero = () => {
  return (
    <>
      {/* Hero wrapper with top margin */}
      <div className="font-poppins mt-20 px-10">
        <h1 className="text-6xl font-bold">CONTACT US</h1>
        <p className="text-xl font-medium text-gray-600 mt-4">
          LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU! 
          WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT, YOU CAN 
          REACH OUT TO US THROUGH THE CONTACT FORM ON THIS PAGE, OR BY PHONE, 
          EMAIL, OR SOCIAL MEDIA.
        </p>
      </div>

     
       <ContactForm/>

        <div>
          <img src="../Service 24_7-pana 1.png" alt="Support" />
        </div>
      
    </>
  )
}

export default Hero
