import { useState } from "react"

export default function Counter() {

    const counterstyle={
        border: '2px solid red'
    }
    const[count, setcount] = useState(0)
    const handdleclick= ()=>{
        console.log('btn clicked');
        // setcount(50)
        const newCount = count+1
        setcount(newCount)
    }

    return(
        <div style={counterstyle}>
            <h3>Count {count}</h3>
            <button onClick={handdleclick}>add</button>
        </div>
    )
 }