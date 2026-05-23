import React, { useState } from 'react'
import Person1 from './Person1'
import Person2 from './Person2'

function UpdatedComponent(Component) {
    function NewComponent() {
    const [count, setCount] = useState(100)

    const sethandler = () => {
        setCount(count => count + 1000)
    }
      return <Component sethandler={sethandler} count={count} />
    }
    return NewComponent;
}

export default UpdatedComponent;