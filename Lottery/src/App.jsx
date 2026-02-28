import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Lottery from "./Lottery.jsx";

function App() {
   // let winningcondition=(ticket)=>{
  //   return ticket.every((num)=>{
  //     return num===ticket[0];
  //   })
  // }

  let winningcondition=(ticket)=>{
   let sum= ticket.reduce((accum,num)=>accum+num,0);
   return sum===15;

  }

  // let winningcondition=(ticket)=>{
  //   return ticket[0]===0;
  // }
  return (
    <>
      <Lottery n={3} winningcondition={winningcondition} />
    </>
  )
}

export default App
