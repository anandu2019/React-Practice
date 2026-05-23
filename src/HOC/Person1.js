
import UpdatedComponent from './main'

function Person1({sethandler, count}) {
  return (
    <div><h1>Ajay set it to {count}</h1>
    <button onClick={sethandler}>Add amount</button>
    </div>
  )
}

export default UpdatedComponent(Person1)