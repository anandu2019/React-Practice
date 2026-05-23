import React, { useState } from 'react'
import UpdatedComponent from './main'
function Person2({sethandler, count}) {
    return (
      <div><h1>Pajay set it to {count}</h1>
      <button onClick={sethandler}>Add amount</button>
      </div>
    )
  }

export default UpdatedComponent(Person2)