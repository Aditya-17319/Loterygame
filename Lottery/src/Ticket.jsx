import "./Ticket.css";
import Ticketnum from "./Ticketnum.jsx"
export default function Ticket({arr}){
    return(
        <div className="Ticket">
            <p>Ticket</p>
        {arr.map((num,idx)=>{
          return  <Ticketnum num={num} key={idx} />
        })}
          
        </div>
    )
}