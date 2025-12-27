import './App.css'
import {useState} from 'react'


function App() {
  let [counter,setCounter] = useState(5);

  const addValue = () =>{
    if(counter < 20)
   setCounter(counter+1)

}

const subValue = () =>{
  if(counter > 0)
  setCounter(counter-1);
}


  return (
    <>
      <h1> This Is button </h1>
      <h3>Counter Value: {counter}</h3>
      <button onClick={addValue}>Add value {counter}</button>
      <br />
      <br />
      <button onClick={subValue}>subtract Value {counter}</button>
    </>
  )
}

export default App
