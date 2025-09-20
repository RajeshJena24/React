import React from 'react'
import Card2 from './Card2'

const Card = (props) => {
    console.log(props)
  return (
    <div className='w-3xl min-h-50 px-5 py-5 m-3 bg-white inline-block text-black font-bold'>
      <img className='px-3 py-3 rounded' src={props.down} alt="" />
      <div className='ml-3'>
        <h3>Author: {props.author}</h3>
        <h3>Download: {props.down}</h3>
        <h3>Height: {props.height}</h3>
        <h3>ID: {props.id}</h3>
      </div>
      
    </div>
  )
}

export default Card