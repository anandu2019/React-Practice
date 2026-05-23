import React from 'react'

function Count({text, count}){
    console.log("Rendering Count",count)
  return (
    <h1>{text}- {count}</h1>
  )
}

export default React.memo(Count)