import {useState} from "react";
import {genrandom,sum} from "./helper.js";
import Ticket from "./Ticket.jsx";
import "./lottery.css";

export default function Lottery({n,winningcondition}){
    let [ticket,setTicket]=useState( genrandom(n));
   let isWin=winningcondition(ticket);
   let buyticket=()=>{
    return setTicket(genrandom(n));
   }
    
    return(
        <div className="lottery">
            <h1 className="titlename">Lottery Game</h1>
            <div >
                <Ticket arr={ticket}/>
            </div>
           <button onClick={buyticket} className="button">generate a number</button>
           <h3 style={{color:"red"}}>{isWin && "Congratulation you won!!"}</h3>
        </div>
    )
}
