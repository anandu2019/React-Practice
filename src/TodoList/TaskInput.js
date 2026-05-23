import React from 'react'
import { useState } from 'react'

function TaskInput({todo, setSearch}) {
const [value, setValue] = useState('')
  return (
    <div><input type='text' value = {value} onChange={(e)=> setValue(e.target.value)}></input>

    <button type="button" onClick={() => {todo(value); setValue("")}}>Submit</button>
    <div><input type='search' placeholder='search' onChange={(e)=> setSearch(e.target.value)}></input></div>
    
    </div>
  )
}

export default React.memo(TaskInput);