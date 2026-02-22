
import { useState } from 'react'
import './App.css'
import Button from './Button'
import ColorBox from './ColorBox'
function App() {

  const colors = ['red', 'green', 'blue', 'yellow', 'purple']

  const [selectedColor, setSelectedColor] = useState('transparent')

  return (
    <>
      <h1>Color Switcher</h1>
      <div className='flex gap-5 justify-center my-5'>
        
        {
          colors.map((color)=>{
            return <Button color={color} setSelectedColor={setSelectedColor}>{color}</Button>
          })
        }
      
      </div>
      
      <ColorBox color={selectedColor}/>
    </>
  )
}

export default App
