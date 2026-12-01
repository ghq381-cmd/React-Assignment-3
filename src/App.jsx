import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count <= 0) {
      setCount(0)
    }else{
      setCount(count - 1)
    }
  }

  function Reset() {
    setCount(0);
  }

  return (
    <>
      <div>
        <h1>Tasbeeh Counter</h1>
        <h2 className="count" style={{ fontSize: '52px' }}>{count}</h2>
        <div className="button-increment">
          <div className="buttons">
            <button id ="plus"  onClick={increment}>+</button>
            <button className="subtract" onClick={decrement}>-</button>
            <br /> <br />
            <button className="Reset" onClick={Reset}>Reset</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
