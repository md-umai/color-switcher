import React from 'react'

function ColorBox(props) {
  return (
    <div style={{backgroundColor: props.color}} className='w-[300px] h-[300px]  rounded-2xl font-extrabold text-center content-center m-5 border-2'>{props.color}</div>
  )
}

export default ColorBox