import logo from './logo.svg';
import './App.css';
import React from 'react';
import ParentComponent from './UseCallbacks/ParentComponent';
import ToDOList from './TodoList/main';
import Timer from './Timer/timer';
import UseDefferedValue from './Concurrent Rendering/useDefferedValue';
import UseTransition from './Concurrent Rendering/useTransition';
// import CounterApp from './Logical/CounterApp';
// import Main from './Redux-React/Main';
// import Expenses from './Redux-React/Expenses';
// import CountMain from './UseReducer/CountMain';
// import Person1 from './HOC/Person1';
// import Person2 from './HOC/Person2';
 
function App() {
  console.log("Logged in from main branch")
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
    {/* <Main/>
    <Expenses/> */}
    <ParentComponent/>
    {/* <CounterApp/> */}
   {/* <Person1/>
   <Person2/> */}
    {/* <CountMain/> */}
    {/* <ToDOList/> */}
    {/* <Timer/> */}
    {/* <UseTransition/> */}
    </div>
  );
}

export default App;
