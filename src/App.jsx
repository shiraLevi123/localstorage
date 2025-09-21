import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StoreItems from "./components/StoreItems";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
    <h1>My Store</h1>
    <StoreItems />
  </div>
  )
}

export default App
