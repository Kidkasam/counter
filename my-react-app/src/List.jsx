import { useState } from "react"

function List(){
    
    const [count , setcount] = useState(0)
    const increment = () =>{
        setcount(c => c + 1)
    }
   
    const decrement = () =>{
        setcount(c => c - 1)
    }
    const reset = () =>{
        setcount( 0)
    }
    return(
        <div className="counter-container">
            <p className="count-display">{count}</p>
            <button className="btn" onClick={decrement}>decrement</button>
            <button className="btn" onClick={reset}>reset</button>
            <button className="btn" onClick={increment}>increment</button>

        </div>
    )
}

export default List