import React, {useState, Component} from "react"
import logo from './logo.svg';
import './App.css';
import Classcomponent from "./Classcomponent.js";

function App() {

  const [number, setNumber]= useState(0)
  return (
    <div className="App">
      <h1>Assignment-2 Counter Application</h1>
      <h2>Functional Component</h2>
      <div className="componentwrapper">
      <button onClick={(e)=>setNumber((p)=>p+1)}>+</button>
      {number>=0&&<h3>{number}</h3>}
      {number==-1&&<h3>{"number cannot be less than 0"}</h3>}
      <button onClick={(e)=>setNumber((p)=>
        {
          if(p>-1)
            return p-1;
          
          else 
            return p;
        })}>-</button>
        </div>
        <Classcomponent/>
    </div>
  );
}

export default App;
