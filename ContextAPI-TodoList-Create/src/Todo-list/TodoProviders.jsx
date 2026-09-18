import React, { createContext, useContext, useReducer } from "react";

export const MyContext = createContext();

const reducerFunction = (todo, action) => {
  //  reducerFunction 2 parameter lega first state is me state todo jo niche useReducer me hai ohi todo ab is me state ki tara works kar re ga.  dusra action.

  //   User Compomets ke liye use.
  //   console.log("Delete Items", action.type);
  //   console.log("Delete Items Id", action.payload);

  //Form Components ke iiye.
  //   console.log("Delete Items Types", action.type);
  //   console.log("ADD_TODO Id", action.payload);

  // User Components me toggles ko handle ke liye use.
  console.log("Toggles Types", action.type);
  console.log("Toggles Id", action.payload);

  switch (action.type) {
    // Add-Todo Items.
    case "ADD_TODO":
      return [...todo, action.payload];

    // Toggles ke liye.
    case "TOGGLE_COMPLETED":
      return todo.map((item) =>
        item.id === action.payload.id
          ? { ...item, married: !item.married }
          : item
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

function TodoProviders({ children }) {
  const [todo, dispatch] = useReducer(reducerFunction, initialTodos);

  //Add itmes function 
  const AddTodoItems = (newTodo) => {
    dispatch({ type: "ADD_TODO", payload: newTodo });
  };  

  //Remove ke liye use.
  const removeTodo = (id) => {
    dispatch({ type: "REMOVE_TODO", payload: { id: id } });
  };

  //ToggleCompleted function.
  const toggleCompleted = (id) => {
    dispatch({ type: "TOGGLE_COMPLETED", payload: { id: id } });
  };


  return (
    <MyContext.Provider
      value={{
        todos: todo,
        dispatch: dispatch,
        removeTodo: removeTodo,
        toggleCompleted: toggleCompleted,
        AddTodoItems: AddTodoItems,
      }}
    >
      {/* key and value pires hai todos:todo */}
      {children}
      {/*  bich ka kuch bhi content dhekne ke liey is se pass karet hai children ko todoApp-components me ham todoprovider se wrap kar re hai is liys todoApp ke sub contents ko dhakne ke lliye children ka use karna padta hai. */}
    </MyContext.Provider>
  );
}

export function useTodos() {
  return useContext(MyContext);
}

export default TodoProviders;
