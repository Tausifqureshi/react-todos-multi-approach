




// import React from "react";
// import { removeTodo, toggleTodo } from "../Redux/todoSlice";
// import { useDispatch } from "react-redux";
// // import "./SingleTodo.css"; // Separate CSS file for better styling

// function SingleTodo({ id, title, completed }) {
//   const dispatch = useDispatch();
//   const lineThrough = {
//     textDecoration: "line-through",
//   };

//   return (
//     <div className="todo-container">
//       <p className="todo-id">ID: {id}</p>
//       <p className="todo-title" style={completed ? lineThrough : null}>
//         Title: {title}
//       </p>
//       <p className="todo-completed">
//         Completed: {completed ? "Yes" : "No"}
//       </p>

//       <div className="todo-buttons">
//         <button
//           className="remove-btn"
//           onClick={() => dispatch(removeTodo({ id: id }))}
//         >
//           Remove Todo
//         </button>
//         <button
//           className="toggle-btn"
//           onClick={() => dispatch(toggleTodo({ id }))}
//         >
//           Toggle Completion
//         </button>
//       </div>
//     </div>
//   );
// }

// export default SingleTodo;











// SingleTodo.jsx
import React from "react";
import { removeTodo, toggleTodo } from "../Redux/todoSlice";
import { useDispatch } from "react-redux";

function SingleTodo({ id, title, completed }) {
  const dispatch = useDispatch();

  return (
    <div className="todo-container">
      <p>ID: {id}</p>
      <p style={completed ? { textDecoration: "line-through" } : null}>
        {title}
      </p>

      <button onClick={() => dispatch(removeTodo({ id }))}>
        Remove
      </button>

      <button onClick={() => dispatch(toggleTodo({ id }))}>
        Toggle
      </button>

      {/* 🔥 Edit button */}
      <button
        style={{ background: "orange" }}
        onClick={() => window.setEditTodo(id)}
      >
        Edit
      </button>
    </div>
  );
}

export default SingleTodo;
