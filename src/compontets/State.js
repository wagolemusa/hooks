import React, {useState} from "react";

const State =() => {
    const [counter, setCounter] = useState(0);
    const [inputValue, setInputValue] = useState("Refuge")

    const increment = () => {
        setCounter(counter + 1)
    }

    const changeValue = (e) => {
        const newValue = e.target.value;
        setInputValue(newValue)

    }

    return(
        <div>

            <span>{counter}</span> &nbsp;&nbsp;&nbsp; 

            <button onClick={increment} className="btn btn-success"> Increment</button><br/><br/> 

            <b>{inputValue}</b><br/>

            <input type="text" placeholder="Enter something...."  onChange={changeValue}/>&nbsp;&nbsp;&nbsp;
        </div>

    )
}

export default State;