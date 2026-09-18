import React from "react";
import Todo from "./Todo";

function Todos({ todos, toggleCompleted, removeTodo, handleEdit }) {
  return (
    <div>
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          {...todo}
          toggleCompleted={toggleCompleted}
          removeTodo={removeTodo}
          handleEdit={handleEdit}
        />
      ))}
    </div>
  );
}

export default Todos;
