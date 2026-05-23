import React, { useEffect, useState, useTransition } from 'react'

function UseTransition() {
const[items, setItems] = useState([])
const[search, setSearch] = useState('');
const[fitered, setFiltered] = useState([])
const[isPending, startTransition] = useTransition();
useEffect(() => {
fetch("https://dummyjson.com/todos").then(res => res.json()).then(result => {
    const todos = result.todos.map(item => item.todo)
   setFiltered(todos);
   setItems(todos)
})
}, [])
    const handleSearch = (e) => {
    let val = e.target.value;
    setSearch(val)
    startTransition(()=> {
    const filteredItem = items.filter(item=> 
        item.toLowerCase().includes(val.toLowerCase())
    )
    setFiltered(filteredItem);
    })
    
};
  return (
    <div><input type='text' onChange={(e) => handleSearch(e)}></input>
    {isPending && <p>Loading.....</p>}
    <ul>
         {fitered.map((item,idx) => (
        <li key={idx}>{item}</li>
    ))}
    </ul>
   
    </div>
  )
}

export default UseTransition