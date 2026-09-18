import React from "react";
import { useSelector } from "react-redux";
import SingleTodo from "./SingleTodo";

function TodoList() {
  const todos  = useSelector((state) => {
    console.log("state mil ri hai",state);
    return state.todos;
  });
  console.log("initial todos mil re hai",todos);

  return (
    <div>
      {todos.map((todo) => (
        <SingleTodo key={todo.id} {...todo} />
      ))}
    </div>
  );
}

export default TodoList;
