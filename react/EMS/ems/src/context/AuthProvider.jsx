import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../utils/localStorage';
export const AuthContext = createContext({employees:[],admin:[]})
const AuthProvider = ({children}) => {
  const [userData, setUserData] = useState();
  // const data = getLocalStorage();
  // console.log(data);
  useEffect(() => {
      const {employees,admin}=getLocalStorage()

  setUserData({employees,admin})
  
   
  },[])
  
  return (
    <div>
      <AuthContext.Provider value={userData}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider

