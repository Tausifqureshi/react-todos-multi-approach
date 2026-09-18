import React, { useState, useContext } from "react";
// import { MyContext } from "./TodoProviders"; is ki jaga ham ek functionme wrap kar ke useTodo ko import kar sakte hai jais niche useTodo function import kar re hai providers-Components me useContext ko bhi use nhi karna pade ga.

import { useTodos } from "./TodoProviders";
import { v4 as uuid } from "uuid";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function TodoForm() {
  // const { dispatch } = useContext(MyContext); //dispatch ye function contextAPI ka use kar ke direct ari hai. us me se destructuring kar ke dispatch function nikal le hai.
  const {dispatch,AddTodoItems } = useTodos(); //jo function import ohi yaha use code ko lengthly na banye is liye ham myContext ki jaga and useContext ki jaga dirct useTodos function import jo bhi logic hai ham provider-Components me hi useTodo function me hi kar diye bus ab sub components me useTodo Function ko same is tara se use karna hai.


  const [inputValue, setInputValue] = useState("");

  // InputHandle Functions.
  const controlHandle = (e) => {
    // console.log(e.target.value);
    setInputValue(e.target.value);
  };

  const submitHandle = (e) => {
    e.preventDefault();
    if (inputValue.trim().length === 0) {
      toast.error("Please enter a valid todo!", { autoClose: 1200 });
      return;
    }
    //

    const newTodo = {
      title: inputValue, 
      married: false,
      //  id : uuid(),
      id: crypto.randomUUID(),
    };
    
    // console.log("Genrate Id",newTodo.id);
    console.log("NewTodoADD", newTodo);

    //dispatch({ type: "ADD_TODO", payload: newTodo }); // aisa bhi kar sakte hai dispatch ka use kar ke but function fir is hi components me bana hoga.

    AddTodoItems(newTodo); // addTodoFunction call us me ek argumenets pass newTodo.

    toast.success("Todo added successfully!");
    setInputValue("");
  };

  return (
    <div>
      <form onSubmit={submitHandle} className="todoForm">
        <input
          className="todoForm__input"
          type="text"
          name=""
          id=""
          placeholder="Enter your todo"
          value={inputValue}
          onChange={controlHandle}
        />
        <button type="submit" className="todoForm__btn">
          ADD-TODO
        </button>
      </form>
      <ToastContainer />
    </div>
  );
}

export default TodoForm;
