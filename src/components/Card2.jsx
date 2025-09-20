import React from 'react'

const Card2 = (props) => {
  return (
    <div>
        <h2 className='bg-amber-200 font-bold text-black rounded'>
            {props.user}
        </h2>
    </div>
  )
}

export default Card2