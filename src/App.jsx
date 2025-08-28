import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import Manage from './components/Manage'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <NavBar />
      <Manage/>
    </>
  )
}

export default App
