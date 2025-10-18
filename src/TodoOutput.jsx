import { useState } from "react";
import "./App.css";

function TodoOutput({tasks, onDelete}) {

    const [isChecked, setIsChecked] = useState(false);

    return (
        <>
        <div className="tipb-container"> 
            <input type="checkbox" 
            id="check"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
            />

            <p style={{ textDecoration: isChecked ? "line-through" : "none" }}>{tasks}</p>

            <button onClick={onDelete}>DELETE</button>
        </div>
        
        </>
    )
}


export default TodoOutput;