import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='header'>
          <h1>HEllO WORLD !</h1>
          <span>My First React App</span>
     </div>
    </>
  )
}

export default App
