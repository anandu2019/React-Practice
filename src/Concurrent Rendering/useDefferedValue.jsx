import React, { useEffect } from 'react'
import { useState, useDeferredValue } from 'react'
// function HeavyList({text}){
// const items = [];
// for(let i=0;i<1500;i++){
//     items.push(<div key ={i}>{text} - Item{i}</div>)
// }
// return <div>{items}</div>;
// }

function UseDefferedValue() {
    const [text, setText] = useState('');
    const deferredValue = useDeferredValue(text);
    const [items, setItems] = useState([])
  useEffect(() => {
    fetch("https://dummyjson.com/todos").then(res => res.json()).then(result => {
     setItems(result.todos.map(item => item.todo))
    })
  }, []) 
  //  console.log(items)

   const filteredItems = items.filter(item => item.toLowerCase().includes(deferredValue.toLowerCase()))
   
  return (
    <div><input type='text' value={text} onChange={(e)=> setText(e.target.value)}></input>
    <p>Imediate Value: {text}</p>
    <p>Deffferwd Value: {deferredValue}</p>
    {/* <HeavyList  text = {deferredValue}/> */}
    <ul>

      {filteredItems.map((item,id) => (
        <li key={id}>{item}</li>
      ))}
    </ul>
    </div>
  )
}

export default UseDefferedValue