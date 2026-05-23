import { type } from '@testing-library/user-event/dist/type';
import React, { useReducer } from 'react'

const initialstate = 0;
const reducer = (state, action) => {
  switch(action.type){
    case 'INCREMENT':
      //return state+1;
      return {c: state.c+1}
    case 'DECREMENT':
      return {c: state.c-1}
     // return state-1;
    case 'RESET':
      return {c: 0}
    default:
      return {c: state.c};
  }

}
function CountMain(){

 const[state, dispatch] =  useReducer(reducer, {c:0})
  return (
    <div><p>Count{state.c}</p>
    <button onClick={() => dispatch({type:'INCREMENT'})}>INCREMENT</button>
    <button onClick={() => dispatch({type:'DECREMENT'})}>DECREMENT</button>
    <button onClick={() => dispatch({type:'RESET'})}>RESET</button>
    </div>
  )
}

export default CountMain