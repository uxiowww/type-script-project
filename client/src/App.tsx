import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import { Counter } from './modules/counter';

function App() {
  const [counter, setCounter] = useState<Counter>({name:"",state:0})
    const [savedCounters, setSavedCounters] = useState<Counter[]>([]);
     const RUSaveCounter = () => {
    setSavedCounters([...savedCounters, counter]);
  };
  return (
    <div className="App">
      {counter.name}-{counter.state}
      <div onClick={() => setCounter(prev=>({...prev,state:prev.state+1}))}>
      +
      </div>
      <div onClick={() => setCounter(prev=>({...prev,state:prev.state-1}))}>
      -
      </div>
      <input type="text" value={counter.name} onChange={
        (e)=>{
        setCounter((prev)=>({...prev, name:e.target.value}))
      }}></input>
      
  <button onClick={RUSaveCounter}>Сохранить результат</button>
      
      <div>
        {savedCounters.map((item, index) => (
          <div key={index}>{item.name} - {item.state}</div>
        ))}
        </div>




      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>dfsdfsdf</p>
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
