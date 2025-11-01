import { useContext, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function App() {
//   const [a,setA] = useState(50); //setA writable elemenet  and a is readable
//   const changeA = ()=>{
//     setA(a+1)
//   }
 
//   return (
//     <>
//       <h1 className='text-5xl text-black bg-pink-700'>User is {a} </h1>
//       <button onClick={changeA}>Increment</button>
//       <button onClick={()=>{setA(a-1)}}>Decrement</button>
//     </>
//   )
// }


// import React from 'react'
// import { use } from 'react'

// const App = () => {
//   const submitHandeler =(e)=>{
//     e.preventDefault();
    
//   }
//   const [username,setusername] = useState("")
//   return (
//     <div>
//       <form onSubmit={(e)=>{
//         submitHandeler(e)//event =e 
//         console.log(username);
//         console.log(setusername())
//         setusername("")
//       }}>
//         <input 
//         value={username} // the changed value is visible on the screen using value
//         onChange={(e)=>{
//           setusername(e.target.value);//setkaru username on each change
          
//         }}
//         className='px-4 py-3 m-5 text-xl' 
//         type="text" 
//         placeholder='Enter your name'/>
//         <button className='px-4 py-3 m-5 text-xl font-semibold rounded-md bg-emerald-600' type='submit' >Submit</button>
//       </form>
//     </div>
//   )
// }


// export default App



// import React from 'react'
// import Header from './components/Header'
// import Navbar from './components/Navbar'
// import Footer from './components/Footer'

// const App = () => {
//   return (
//     <>
//   <Navbar />


//    <Footer/>
//     </>
//   )
// }

// export default App


// import React from 'react'
// import Card from './components/Card'
// import './index.css'
// const App = () => {
//   const users =[
//   {
//     "name": "Alice Johnson",
//     "city": "New York",
//     "age": 28,
//     "profession": "Software Engineer",
//     "profile_photo": "https://randomuser.me/api/portraits/women/1.jpg"
//   },
//   {
//     "name": "Rahul Sharma",
//     "city": "Mumbai",
//     "age": 32,
//     "profession": "Graphic Designer",
//     "profile_photo": "https://randomuser.me/api/portraits/men/2.jpg"
//   },
//   {
//     "name": "Maria Gonzalez",
//     "city": "Madrid",
//     "age": 25,
//     "profession": "Doctor",
//     "profile_photo": "https://randomuser.me/api/portraits/women/3.jpg"
//   },
//   {
//     "name": "James Smith",
//     "city": "London",
//     "age": 40,
//     "profession": "Teacher",
//     "profile_photo": "https://randomuser.me/api/portraits/men/4.jpg"
//   },
//   {
//     "name": "Hana Kim",
//     "city": "Seoul",
//     "age": 29,
//     "profession": "Data Analyst",
//     "profile_photo": "https://randomuser.me/api/portraits/women/5.jpg"
//   }
// ]
// ;



//   return (
//     <div>
//       <div className='p-10'>
//         {users.map(function(elem,idx){
//           return <Card key={idx} username={elem.name} age={elem.age} city={elem.city} profession={elem.profession} photu={elem.profile_photo} />
//         })}
//       </div>
     

//     </div>
//   )
// }

// export default App


// import React from 'react'
// import EX from './components/EX'

// const App = () => {
//   return (
//     <div>
//         <EX name ="Vaishnavi"/>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import axios from 'axios'
// //https://picsum.photos/v2/list
// const App = () => {
//   const [data,setData] = useState([])
//   const getData = async()=>{
//     //data coming from api are in the promise format and async
//     const respose = await axios.get('https://picsum.photos/v2/list?page=2&limit=10')
//     setData(respose.data);
 
    
    
//   }

//   useEffect(() => {
//   getData()
//   }, [])
//   return (
//     <div className='p-10 m-2'>
//       <button onClick={getData} className='px-6 py-6 m-5 text-2xl font-semibold text-white bg-blue-400 rounded-md py- active:scale-90'>Get Data</button>
//       <div className='w-full p-6 bg-blue-100'>
//         {data.map(function(elem,idx){
//           return <div key={idx} className='flex items-center justify-between w-full px-6 py-6 mb-3 text-black rounded-md bg-gray-50'>
//             <img className='h-40' src={elem.download_url} alt="" />
//             <h1>{elem.author}</h1>
//           </div>
          
//        })}
//       </div>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import About from './pages/About'
// import Product from './pages/Product'
// import Home from './pages/Home'
// import Contact from './pages/Contact'
// import Header from './components/Header'
// const App = () => {
//   return (
//     <div>
//       <Header/>
//       <Routes>
//         <Route path='/' element={<Home/>}/>
//         <Route path='/about' element={<About/>}/>
//         <Route path='/product' element={<Product/>}/>
//         <Route path='/contact' element={<Contact/>}/> 
//       </Routes>
//     </div>
//   )
// }

// export default App


import React from 'react'
import Header from './context/Header'
import Footer from './context/Footer'
import Section from './context/Section'
import { DataContext } from './context/UserContext'

const App = () => {
  const data = useContext(DataContext)
  console.log(data.username);
  
  return (
    <div>
      <h1>Hi dear</h1>
      <Header/>
      <Section/>
      <Footer/>
    </div>
  )
}

export default App
