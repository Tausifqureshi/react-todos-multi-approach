import React from "react";
// import {toast } from "react-toastify";
import { ImCross } from 'react-icons/im';

function User({ id, title, married, dispatch }) {

  const removeTodo = () => {
  dispatch({ type: "REMOVE_TODO", payload:{ id: id }});

  };  

  const toggleCompleted = ()=>{
    dispatch({type: "TOGGLE_COMPLETED", payload:{id: id}})
  }


  return (
    <div className="todo">
      <div className="todo_tile">
      <input type="checkbox" checked={married} onChange={toggleCompleted}/>

        <p className={`${married ? "completed" : ""}`}>Title: {title}</p>

        <p>Learning-Status {married ? "Yes" : "No"}</p>
        <p>ID: {id}</p>
      </div>

      <div className="cross-btn"  onClick={ removeTodo}>
        {" "}
        <ImCross />
      </div>
    </div>
  );
}

export default User;
