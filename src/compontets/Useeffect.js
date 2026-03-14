import React, {useEffect, useState} from "react";
import axios from "axios";

const Useeffect = () =>{
    const [data, setData] = useState("")

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/comments")
            .then((response) => {
                console.log(response.data)
                setData(response.data[10].email);
            })
    }, []);

    return(
        <div>
            <h4>Fatching data using useEffect hooks</h4>
           <h2><b>{data}</b></h2>
        </div>
    )
}
export default Useeffect; 



