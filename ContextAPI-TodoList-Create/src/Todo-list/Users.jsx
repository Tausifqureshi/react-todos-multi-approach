import React, { useContext } from "react";
// import { MyContext } from "./TodoProviders";

import { useTodos } from "./TodoProviders";
import User from "./User";


function Users() {
  // const { todos } = useContext(MyContext); //ContextAPI ka use hora value ko share karne ke liye.

  const {todos} = useTodos();

  return (
    <>  
      {todos.map((item, index) => (
        <User key={index} {...item} />
      ))}
    </>
  );
}

export default Users;
