import React, {useRef, useState} from "react";

const Useref = () => {
    const inputRef = useRef(null);
    const [text, setText] = useState("")

    const RefChange = () => {
        const myData = inputRef.current.value;
        setText(myData)
        inputRef.current.value = ""
       
    }
    return(
        <div>
            <h3>useRef state in React</h3>

            <h4>wise</h4>
            <b>{text}</b><br/><br/>
            <input type="text" placeholder="Ex..." ref={inputRef}/>
            <button className="btn btn-info" onClick={ RefChange}>Change Name</button>
        </div>
    )
}

export default Useref;