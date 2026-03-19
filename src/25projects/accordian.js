//single selectiuon
//multiple selection 

import { useState } from "react"
import data from "./data";
import "./styles.css"


export default function Accordian() {
    const [selected, setSelected] = useState(null);
    const [enableMultiSelection, setEnableMultiSelection] = useState(false);
    const [ multiple, setMultiple] = useState([]);
    
    function handleSingleSelection(getCurrentId){
        setSelected(getCurrentId === selected ? null : getCurrentId)
    }

    function handleMultipleSection(getCurrentId){
        let cpyMutiple = [...multiple];
        const findIndexOfCurrentId = cpyMutiple.indexOf(getCurrentId)
        if(findIndexOfCurrentId === -1) cpyMutiple.push(getCurrentId)
        else cpyMutiple.splice(findIndexOfCurrentId, 1)
        setMultiple(cpyMutiple)
    }

    console.log(selected, multiple)

    return (
        <>
            <div className="wrapper">
                <button onClick={()=> setEnableMultiSelection(!enableMultiSelection)}>Enable Multi selection</button>
                <div className="accordian">
                    {
                        data && data.length > 0 ?(

                            data.map((dataItem) => (
                                <div className="item">
                                <div
                                 onClick={
                                    enableMultiSelection
                                        ? () => handleMultipleSection(dataItem.id)

                                        : ()=>handleSingleSelection(dataItem.id)
                                } 
                                className="title">
                                <h3>{dataItem.question}</h3>
                                <span>+</span>
                            </div>


                                {
                                    enableMultiSelection
                                    ? multiple.indexOf(dataItem.id) !== -1 &&(
                                        <div className="selectedata">{dataItem.answer}</div>
                                    )
                                    : selected === dataItem.id && (
                                        <div className="selectedata">{dataItem.answer}</div>
                                    )
                                }

                            {/* {
                                selected === dataItem.id || multiple.indexOf(dataItem.id) !== -1 ?(
                                <div className="selectedata">{dataItem.answer}</div>

                                ) : null } */}
                            </div>
                            ))
                        ) :(
                        
                        <div>No Data found</div>
                    )}
                </div>

            </div>

        </>
    )

}