import React from 'react'

function Button(props) {

    function setColor() {
        props.setSelectedColor(props.color)
    }

  return (
    <button onClick={setColor} style={{backgroundColor:props.color}}>{props.children}</button>
  )
}

export default Button