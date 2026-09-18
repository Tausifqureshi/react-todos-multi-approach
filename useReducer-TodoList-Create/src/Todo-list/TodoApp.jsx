import React, { act, useReducer, useState } from "react";
import TodoForm from "./TodoForm";
import Users from "./Users";
import "./todo.css";

const reducerFunction = (todo, action) => {
  //2 parameter lga first state is me state todos hoga dusra action
  //   User Compomets ke liye use.
    // console.log("Delete Items", action.type);
    // console.log("Delete Items Id", action.payload);

  //Form Components ke iiye. 
    console.log("Delete Items Types", action.type);
    console.log("ADD_TODO Id", action.payload);

  // User Components me toggles ko handle ke liye use.
  // console.log("Toggles Types", action.type);
  // console.log("Toggles Id", action.payload);


  switch (action.type) {
    // Add-Todo Items.
    case "ADD_TODO":
      return [...todo, action.payload];

    // Toggles ke liye.
    case "TOGGLE_COMPLETED":
      return todo.map((item) =>
        item.id === action.payload.id ? { ...item, married: !item.married } : item
      );

    

    // Remove ke liye use.
    case "REMOVE_TODO":
      return todo.filter((item) => item.id !== action.payload.id);

    default:
      return todo;
  }
};

const initialTodos = [
  { id: 1, title: "Learn React", married: false },
  { id: 2, title: "Node.js", married: true },
  { id: 3, title: "Firebase", married: false },
];

function TodoApp() {
  const [todo, dispatch] = useReducer(reducerFunction, initialTodos);

  return (
    <div className="container">
      <TodoForm dispatch={dispatch} />

      <Users todo={todo} dispatch={dispatch} />
    </div>
  );
}

export default TodoApp;
