import React from 'react'

function Display({btn}) {
  return (
    <div className='mt-3 mb-5'>
      <input className='w-80 h-13 bg-white px-3 py-1 rounded-3xl text-3xl text-gray-400' value={btn} readOnly></input>
    </div> 
  )
}

export default Display

