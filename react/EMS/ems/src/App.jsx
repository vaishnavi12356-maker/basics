import { useContext, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

function App() {
  // useEffect(() => {
  //   setLocalStorage(),
  //   getLocalStorage()
  // },)
  const [user, setUser] = useState(null)
  const [loggedInUserData,setLoggedInUserData] = useState(null)
  const authdata = useContext(AuthContext)
  // console.log(data.admin);
  // console.log(data.employees);
  
  // useEffect(() => {
  //   if(authdata){
  //   const loggedUser = localStorage.getItem("loggedUser")
  //   if(loggedUser){
  //     setUser(loggedUser.role)
  //   }
  // }
  
  
  // }, [authdata]);
  
  const handleLogin =(email,password)=>{
    if(email=="admin@me.com" && password=='123'){
         setUser('admin')
         setLoggedInUserData({ role: "admin", email });

         localStorage.setItem("loggedInUser",JSON.stringify({role:'admin'}))
        //  console.log(user);
         
          
    }else if(authdata){
     const employee = authdata.employees.find((e)=>email == e.email && password == e.password)
      if (employee) {
         setUser('employee')
         setLoggedInUserData(employee); 
          localStorage.setItem("loggedInUser",JSON.stringify({role:'employee'}))

      }

    //  console.log(user);
     
    }
    
    
    else{
      alert("Invalid Credentials.")
    }
  }
  // handleLogin('admin@me.com','123')
 
  
  return (
    <>
      {!user ? <Login handleLogin={handleLogin}/>:''}
      {user=="admin" ?<AdminDashboard/> : <EmployeeDashboard data={loggedInUserData}/>}
      {/* <EmployeeDashboard/>
      <AdminDashboard/> */}

    </>
  )
}

export default App
