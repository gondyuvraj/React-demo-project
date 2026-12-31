import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    username: "Yuvraj",
    age: 23
  }

  return (
    <>
     <h1 className='bg-pink-400'>Tailwind test</h1> 
     <Card username="photo" />
     <Card />


    </>
  )
}

export default App
