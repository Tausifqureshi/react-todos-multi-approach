import React, { useState } from "react";
import { v4 as uuid } from "uuid";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

function TodoForm({dispatch}) {
  
  const [inputValue, setInputValue] = useState("");

  const controlHandle = (e) => {
    // console.log(e.target.value);
    setInputValue(e.target.value);
  };

  const submitHandle = (e)=>{
  e.preventDefault();
  if (inputValue.trim().length === 0) {
    toast.error("Please enter a valid todo!",{autoClose: 1200,});
    return;
  } 
  
  
  const newTodo = {
     title: inputValue,
     married: false,
    //  id : uuid(),
     id : crypto.randomUUID(),
     
  }
  // console.log("Genrate Id",newTodo.id);
  console.log("NewTodoADD",newTodo);

  dispatch({type: 'ADD_TODO', payload: newTodo});

  toast.success("Todo added successfully!");
  setInputValue('')

  }
  

  return (
    <div>

    <form onSubmit={submitHandle} className="todoForm">
    <input className="todoForm__input"
        type="text"
        name=""
        id=""
        placeholder="Enter your todo"
        value={inputValue}
        onChange={controlHandle}
      />
      <button type="submit" className="todoForm__btn">ADD-TODO</button>
      
    </form>
    <ToastContainer />
   
    </div>
  );
}

export default TodoForm;
