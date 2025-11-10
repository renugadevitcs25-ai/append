import React, { useState } from "react";
function Home() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  function addTask() {
    if (task !== "") {
      setList([...list, task]);
      setTask("");
    }
}
  return (
    <div style={{  marginTop: "50px" }}>
      <h2 style={{ textAlign: "center"}} >My To-Do App</h2>
      <input 
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      /><br></br><br></br><br></br>
      <button onClick={addTask}>Add</button><br></br><br></br><br></br>
      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default Home; 
