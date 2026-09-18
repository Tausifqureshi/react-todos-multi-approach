import React, { useContext } from "react";
import { ImCross } from "react-icons/im";
// import { MyContext } from "./TodoProviders";

import { useTodos } from "./TodoProviders";

function User({ id, title, married }) {
  // const { dispatch } = useContext(MyContext); //ContextAPI ka use hora value ko share karne ke liye.
  
  const { removeTodo,toggleCompleted } = useTodos();


  // const removeTodo = () => {
  //   dispatch({ type: "REMOVE_TODO", payload: { id: id } });
  // };

  // const toggleCompleted = () => {
  //   dispatch({ type: "TOGGLE_COMPLETED", payload: { id: id } });
  // };  

  return (
    <div className="todo">
      <div className="todo_tile">

        <input type="checkbox" checked={married} onChange={()=>{toggleCompleted(id)}} />

        <p className={`${married ? "completed" : ""}`}>Title: {title}</p>

        <p>Learning {married ? "Yes" : "No"}</p>
        <p>ID: {id}</p>
      </div>

      <div className="cross-btn" onClick={()=>{removeTodo(id)}}>
        {" "}
        <ImCross />
      </div>
    </div>
  );
}

export default User;
