// TodoForm.jsx
import React, { useState, useEffect } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, updateTodo, clearAll } from "../Redux/todoSlice";
import { toast } from "react-toastify";

function TodoForm() {
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null); // 🔥 Track edit mode

  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos);

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim().length === 0) {
      toast.error("Please enter a valid todo!", { autoClose: 1200 });
      return;
    }

    // 🔥 If editing → update todo
    // if (editId) {

    //   dispatch(updateTodo({ id: editId, newTitle: title }));
    //   toast.success("Todo updated!", { autoClose: 1100 });
    //   setTitle("");
    //   setEditId(null);
    //   return;
    // }

    

    // 🔥 If adding new

    const newTodos = {
      id: nanoid(),
      title: title,
      completed: false,
    };

    dispatch(addTodo(newTodos));

    toast.success("Todo added!", { autoClose: 1100 });
    setTitle("");
  }

  // 🔥 When clicking edit button – set form values
  // function handleEdit(id) {
  //   const t = todos.find((item) => item.id === id);
  //   setTitle(t.title);
  //   setEditId(id);
  // }

  useEffect(() => {    
  if (editId) {
    const t = todos.find((item) => item.id === editId);
    if (t) setTitle(t.title);
  }
}, [editId, todos]);

  function handleEdit(id) {
    setEditId(id);
  }

  // 🔥 Expose handleEdit globally (shortcut
  useEffect(() => {
    window.setEditTodo = handleEdit;
  }, [todos]);

  return (
    <>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={title}
          placeholder="Enter todo"
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">{editId ? "Update Todo" : "Add Todo"}</button>
      </form>

      {/* CLEAR ALL BUTTON */}
      <button
        style={{
          marginTop: "20px",
          padding: "10px",
          background: "red",
          color: "#fff",
        }}
        onClick={() => dispatch(clearAll())}
      >
        Clear All
      </button>

      {/* 🔥 Pass handleEdit into TodoList via window (easy shortcut) */}
      {/* {(window.setEditTodo = handleEdit)} */}
    </>
  );
}

export default TodoForm;
