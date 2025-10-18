import { useState, useEffect } from "react";
import TodoOutput from "./TodoOutput";

function App() {


  const saved = localStorage.getItem("myTodoList");
  const [TodoList, setTodoList] = useState(saved ? JSON.parse(saved) : ["Talk", "Feed", "Run"]);


  useEffect(() => {
    localStorage.setItem("myTodoList", JSON.stringify(TodoList));

  }, [TodoList]);

  const [NewInput, setNewInput] = useState("");

const handleAddInput = () => {
  if(NewInput.trim()) {
    setTodoList([...TodoList, NewInput]);
    setNewInput("");
  }
}

const handleDeleteInput = (indexDelete) => {
  setTodoList(TodoList.filter((_, index) => index !== indexDelete))
}

  return (
    <>
    <header>
      <h1>TODO LIST</h1>
    
   
    <input 
    type="text" 
    id="myInput"
    value={NewInput}
    onChange={(e) => setNewInput(e.target.value)}
    placeholder="Add a List"
    />
    <button onClick={handleAddInput}>ADD</button>
    
    </header>

    <ul>
      {TodoList.map((list, index) => (
        <TodoOutput key={index} 
        tasks={list}
        onDelete={() => handleDeleteInput(index)}
        />
      ))}
    </ul>
    </>
    
  )
}


export default App