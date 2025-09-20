import React, { useContext } from 'react'
import { DataContext } from '../context/UserContext'

const Contact = () => {
  const data = useContext(DataContext);
  return (
    <h1>Contact {data.age}</h1>
  )
}

export default Contact