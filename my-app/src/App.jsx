import { use, useEffect, useState } from 'react'
import './App.css'

function App() {
  const[count, setCount] = useState(0);
  const[total, setTotal] = useState(1);

  function handleClick() {
    setCount(count+1);
  }

  function handleTotal() {
    setTotal(total+1);
  }

  // Variation 1 (runs on every render)
  // useEffect(() => {
  //   alert("I will render each time.")
  // })
    

  // Variation 2 (runs on only 1st render)
  // useEffect(() => {
  //   alert("I will run on only 1st render.")
  // }, [])


  // Variation 3 (runs every time when count is updated)
  //   useEffect(() => {
  //   alert("I will run every time when count is updated.")
  // }, [count])  


  // Variation 4 (runs every time when count/total is updated)
  //   useEffect(() => {
  //   alert("I will run every time when count/total is updated.")
  // }, [count, total])  

  // Variation 5 (add a clean-up func)
  // useEffect(() => {
  //   alert("Count is updated")
  
  //   return () => {
  //     alert("Count is unmounted from UI")
  //   }
  // }, [count])

  

    return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>
        Update count
      </button>

      <br />

      <p>Total: {total}</p>
      <button onClick={handleTotal}>
        Update total
      </button>
    </div>

    
  )
}

export default App
