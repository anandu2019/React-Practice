import React, { useEffect, useState } from 'react'
import { useRef } from 'react';

function Timer() {
  const [timer, setTimer]= useState("00:00:00")
  const [count, setCount] = useState(0);
 
  // let timer;
  const currentValue = useRef(null);
  useEffect(()=>{
    const time = document.getElementById("currentVal").textContent;

  }, [])
 
  const startTick = () =>{
    if(currentValue.current !== null )return ;
   
    currentValue.current = setInterval(() =>{
      
      setCount(prev => {
        const newresult= prev+1;  
       //console.log(newresult)

       const hrs = String(Math.floor(newresult/3600)).padStart(2,"0");
        const min = String(Math.floor((newresult%3600)/60)).padStart(2,"0");
        const sec = String(Math.floor(newresult%60)).padStart(2,"0");
      //  console.log(`${hrs}:${min}:${sec}`);

        setTimer(`${hrs}:${min}:${sec}`)
         return newresult;
        })
 
     
    }, 1000)
  }

  const stopTick = () =>{
    clearInterval(currentValue.current)
    currentValue.current = null;
  }

  const resetTick = () =>{
    stopTick();
    setTimer("00:00:00")
    setCount(0)

  }
    // const hrs = 

   
  // const currentValue = document.getElementById("currentVal").textContent;
  
  return (
    <div><label>Timer</label>
    <h1 id="currentVal">{timer}</h1>
    <button id="start" onClick={startTick}>Start</button>
     <button id="stop" onClick={stopTick}>Stop</button>
    <button id="reset" onClick={resetTick}>Reset</button>
    </div>
  )
}

export default Timer