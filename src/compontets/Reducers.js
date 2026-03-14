import React, {useReducer} from "react";


const reducer = (state, action) =>{
    switch(action.type){
        case "INCREAMENT":
            return {count: state.count + 1, showText: state.showText }
        case "toggleShowText":
            return {count: state.count, showText: !state.showText}
        default:
            return state;
    }
}

const Reducers = () => {
    const [state, dispatch] = useReducer(reducer, {count: 0, showText: true})
    return(
        <div>
            <h3>{state.count}</h3>

            <button className="btn btn-primary"
                onClick={() =>{
                    dispatch({type: "INCREAMENT"});
                    dispatch({type: "toggleShowText"});
                }}
            >Click Here</button>
            {state.showText && <p>This is text</p>}
        </div>
    )
}

export default Reducers;
