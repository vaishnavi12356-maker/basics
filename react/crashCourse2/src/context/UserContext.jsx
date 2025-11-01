import React, { createContext } from 'react'
export const DataContext = createContext()
const UserContext = ({children}) => {
  const userData = {
      username:"vaishnavi",
      email:"vaishnavijokhe@gmaul.com",
      city:"Bhopal"
  }
  return (
    <div>
      {/* <h1> {children}</h1> */}
      <DataContext.Provider value={userData}>
        {children}
      </DataContext.Provider>
    </div>
  )
}

export default UserContext
