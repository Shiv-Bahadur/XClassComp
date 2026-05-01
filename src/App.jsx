import { useState } from 'react'
import './App.css'
import ClassComp from './ClassComp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ClassComp/>
    </>
  )
}

export default App
