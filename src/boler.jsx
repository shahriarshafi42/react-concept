import { useState } from "react"

 export default function Bowler() {
    const bolerStle = {
        border: '2px solid green'
    }
    

    const[ball, setball] = useState(0)
    const [six, setSix]= useState(0)
    const handdleball1 = ()=>{
        console.log('ball 1 clicked');
        const newball = ball+1 
        setball(newball)
        
    }
    const handdleball4=()=>{
        const newball = ball + 4
        setball(newball)
    }
    const handdleball6=()=>{
        const newball = ball + 6
        const newsix = six+1 
        setSix(newsix)
        setball(newball)
    }
    
    return(
        <div style={bolerStle}>
            <h5>Bowler : Bangla Bowler</h5>
            {
                six > 6 && <small>over finished</small>
            }
            {
                ball> 50 && <p>you scroed 50 Congrats</p>
                
            }
            <h2>ball :{ball} </h2>
            <h3>Amount Six: {six}</h3>
            <button onClick={handdleball1}>ball 1</button>
            <button onClick={handdleball4}>ball 4</button>
            <button onClick={handdleball6}>ball 6</button>       
        </div>
    )
}