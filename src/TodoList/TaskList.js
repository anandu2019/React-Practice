import React from 'react'

function TaskList({listData}) {
  return (
    <div>TaskList
<ul>{listData && listData.map((item,index) => 
    
    <li key={index}>{item}</li>
    )}</ul>

    </div>
  )
}

export default TaskList