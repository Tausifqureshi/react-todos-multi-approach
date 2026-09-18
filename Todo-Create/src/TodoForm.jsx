import React, { useState, useEffect } from "react";
// import { v4 as uuid } from "uuid";
import { v4 as uuid } from "uuid";
import { toast } from "react-toastify";

function TodoForm({ addTodo, isEdit, editTodo, updateTodo }) {
  const [title, setTitle] = useState("");

  // Jab edit mode me aaye to value input me fill ho jaaye
  useEffect(() => {
    if (isEdit && editTodo) {
      setTitle(editTodo.title);
    }
  }, [isEdit, editTodo]);  

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim().length === 0) {
      toast.error("Please enter valid todo!");
      return;
    }

    // UPDATE LOGIC
    if (isEdit) {

      // object ke time aisa karna hai
      const updated = {
        ...editTodo,
        title: title,
      };

      updateTodo(updated);

      // parametrs ke hisaab se call karna hai function ko
      // updateTodo(editTodo.id, title); // 👈 YAHI MAIN FIX HAI
      toast.success("Todo Updated!",{
        autoClose: 100

      });
      setTitle("");
      return;
    }

    // ADD LOGIC
    const newTodo = {
      id: uuid(),
      title: title,
      married: false,
    };

    addTodo(newTodo);
    toast.success("Todo Added!");
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="todoForm">
      <input
        className="todoForm__input"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value.toUpperCase())}
        placeholder="Enter Todo"
      />

      <button type="submit" className="todoForm__btn">
        {isEdit ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default TodoForm;
