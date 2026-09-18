import React from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function TodoApp() {
  return <div>
   <h1>Todo App Use Redux</h1>
   <TodoForm />
    <TodoList />
  </div>;
}

export default TodoApp;
