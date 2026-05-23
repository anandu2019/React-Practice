import React from 'react';
import Count from './Count';
import Button from './Button';
import { useState, useRef } from 'react';
import { useCallback } from 'react';
/// ---- test ---//
const  ParentComponent = () => {
  console.log("Render")
  const [salary, setSalary] = useState(50000);
  const [age, setAge] = useState(25);
  const [sample, setSample] = useState("")

  const inputRef = useRef();

  const incrementSalary = useCallback(() => {
    setSalary(prevSalary => prevSalary+100)}, [])
  
  // const incrementSalary = () =>{
  //   setSalary(prev => prev+100)
  // }

  const handleButtonClick = () =>{
    inputRef.current.focus();
    setSample(inputRef.current.focus())

  }

  const incrementAge = useCallback(() =>{
    setAge(prevAge => prevAge+1)}, [])
  

  return (
    <div>
      <input ref={inputRef} type = "text"/>
      <button onClick={handleButtonClick}>Focus</button>
        <Count text='Salary' count={salary}/>
        <Button handleClick={incrementSalary}>Salary</Button>
        <Count text='age' count={age}/>
        <Button handleClick={incrementAge}>Age</Button>
        </div>
  )
}

export default ParentComponent