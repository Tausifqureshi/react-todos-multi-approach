import React from "react";
import { ImCross } from "react-icons/im";

function Todo({ id, married, title, toggleCompleted, removeTodo, handleEdit }) {
  return (
    <div className="todo">
      <div className="todo_tile">
        <input
          type="checkbox"
          checked={married}
          onChange={() => toggleCompleted(id)}
        />

        <p className={married ? "completed" : ""}>
          {title}
        </p>
      </div>

      <button
        className="edit-btn"
        onClick={() => handleEdit({ id, married, title })}
      >
        Edit
      </button>

      <div className="cross-btn" onClick={() => removeTodo(id)}>
        <ImCross />
      </div>
    </div>
  );
}

export default Todo;
