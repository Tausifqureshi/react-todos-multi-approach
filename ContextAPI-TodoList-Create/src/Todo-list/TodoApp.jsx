import React from "react";
import TodoForm from "./TodoForm";
import Users from "./Users";
import "./todo.css";
import TodoProviders from "./TodoProviders";

function TodoApp() {
  return (
    <>
      {/* <h1>Tausid</h1> */}
      <TodoProviders>
        <div className="container">
          <TodoForm />
          <Users />
        </div>
      </TodoProviders>
    </>
  );
}

export default TodoApp;
