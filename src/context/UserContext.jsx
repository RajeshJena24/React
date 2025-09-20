import React, { createContext } from 'react'

export const DataContext = createContext();

const UserContext = ({children}) => {
    const User = {
        name:"Rajesh",
        age:"21",
        city:"Balasore"
    }
  return (
    <DataContext.Provider value={User}>
        {children}
    </DataContext.Provider>
  )
}

export default UserContext