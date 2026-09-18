import React from "react";
import User from "./User";

// function Users({ todo ,toggleCompleted, removeTodo}) {
function Users({ todo,dispatch}) {
  return (
    <>
      {todo.map((item, index) => (
        <User key={index} {...item} dispatch={dispatch}/>
      ))}
    </> 
  );
}

export default Users;
{/* <User key={index} {...item}  toggleCompleted={toggleCompleted} removeTodo={removeTodo}/> */}
