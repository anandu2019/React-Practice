import React from 'react'
import { useState, useEffect } from 'react'
import TaskInput from './TaskInput'
import TaskList from './TaskList'
function ToDOList() {

  const [task, setTask] = useState([])
  const [search, setSearch] = useState('')
  const [filteredList, setfilteredList] = useState()

  useEffect(() => {
    fetch("https://dummyjson.com/todos").then(res => res.json()).then(result => {
      const finalResult = result.todos.map(item => item.todo);
      setTask(finalResult)
    })
  }, [])
  //debounce effect

  useEffect(() => {

    const handler = setTimeout(() => {
      if (search.trim() === "") {
        setfilteredList(task)
      }
      else {
        // console.log(search)
        setfilteredList(task.filter(item =>
          item.toLowerCase().includes(search.toLowerCase())
        ))
      }
    }, 500)

    return () => {
      clearTimeout(handler)
    }
  }, [search, task]);

  const handleToDO = (data) => {
    console.log(data)
    setTask([...task, data])
    setfilteredList([...task, data])
  }
  return (
    <div>
      <TaskInput todo={handleToDO} setSearch={setSearch} />
      <TaskList listData={filteredList} />
    </div>
  )
}

export default ToDOList