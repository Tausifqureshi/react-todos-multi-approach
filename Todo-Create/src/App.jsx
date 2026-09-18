import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import Todos from "./Todos";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./CSS/index.css";

function App() {
  const [todo, setTodo] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("todos")) || [
        { id: 1, title: "Learn React", married: false },
        { id: 2, title: "Node.js", married: true },
        { id: 3, title: "Firebase", married: false },
      ]
    );
  });

  const [isEdit, setIsEdit] = useState(false);
  const [editTodo, setEditTodo] = useState(null);

  // / ⭐ AUTO SAVE TO LOCAL STORAGE  useEffect ke time code aisa only aisa
  // useEffect(() => {
  //   localStorage.setItem("todos", JSON.stringify(todo));
  // }, [todo]);

  // ⭐ ADD TODO
  const addTodo = (newTodo) => {
    setTodo((prev) => {
      const updated = [...prev, newTodo];
      localStorage.setItem("todos", JSON.stringify(updated));
      return updated;
    });
  };

  // ⭐ TOGGLE COMPLETED
  const toggleCompleted = (id) => {
    setTodo((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, married: !item.married } : item
      );

      localStorage.setItem("todos", JSON.stringify(updated));
      return updated;
    });
  };

  // ⭐ REMOVE TODO
  const removeTodo = (removeId) => {
    setTodo((prev) => {
      const updated = prev.filter((item) => item.id !== removeId);
      localStorage.setItem("todos", JSON.stringify(updated));
      return updated;
    });
  };

  // ⭐ EDIT MODE START
  const handleEdit = (todoItem) => {
    setIsEdit(true); // edit mode on kar diya
    setEditTodo(todoItem); // pura object store ho gaya
  };

  // // ⭐ UPDATE TODO (Your required format)
  // const updateTodo = (id, newTitle) => {
  //   setTodo((prev) => {
  //     const updated = prev.map((item) =>
  //       item.id === id ? { ...item, title: newTitle } : item
  //     );

  //     localStorage.setItem("todos", JSON.stringify(updated));
  //     return updated;
  //   });

  //   setIsEdit(false);
  //   setEditTodo(null); //Yeh line simply ye bol rahi hoti hai"Edit mode khatam, ab koi todo edit nahi ho raha."
  // };




  
  // ⭐ UPDATE TODO (Alternative object format)
  const updateTodo = (updatedTodo) => {
  setTodo((prev) => {
    const updated = prev.map((item) =>
      item.id === updatedTodo.id ? updatedTodo : item
    );

    // 👇 LOCAL STORAGE UPDATE YAHI HOTA HAI
    localStorage.setItem("todos", JSON.stringify(updated));
    return updated;
  });

  setIsEdit(false);
  setEditTodo(null);
};


  // ⭐ CLEAR ALL TODOS
  const clearTodos = () => {
    setTodo([]);
    localStorage.removeItem("todos");
  };

  return (
    <div className="container">
      <h1 className="main-title">Todo List</h1>

      <TodoForm
        addTodo={addTodo}
        isEdit={isEdit}
        editTodo={editTodo}
        updateTodo={updateTodo}
      />

      <Todos
        todos={todo}
        toggleCompleted={toggleCompleted}
        removeTodo={removeTodo}
        handleEdit={handleEdit}
      />

      <ToastContainer />
    </div>
  );
}



export default App;