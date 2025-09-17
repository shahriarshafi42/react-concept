import { useState } from 'react'

import './App.css'
import './counter'
import Counter from './counter'
import './boler'
import Bowler from './boler'
function App() {
 
 const handdleclick= ()=> alert('btn clicked')
 const handdleadd =(num)=>{
const newnum = num+5
alert(newnum)
 }
  return (
    <>
    
      <h3>Vite + React</h3>
     <Bowler></Bowler>

      {/* <Counter></Counter>       */}
      {/* <button onClick={handdleclick}>click me</button> */}

     {/* <button onClick={()=>handdleadd(6)}>click here</button> */}
     
    </>
  )
}

export default App
