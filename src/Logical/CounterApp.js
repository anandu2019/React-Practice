import React from 'react'
import Start from './Start'
import Stop from './Stop'
import Pause from './Pause'
import { useState } from 'react'
function CounterApp() {
  const [count, setCount] = useState(0);
  
  const handleStart = () =>{
   setCount(count+1);
  }

  const handleStop = () =>{
    setCount(0);
  }

  const handlePause = () =>{
    set
  }
  
  return (
    <div>
        <h1>Counter:{count}</h1>
        <Start handleStart = {handleStart}/>
        <Stop handleStop = {handleStop}/>
        <Pause handlePause={handlePause}/>
        </div>
  )
}

export default CounterApp