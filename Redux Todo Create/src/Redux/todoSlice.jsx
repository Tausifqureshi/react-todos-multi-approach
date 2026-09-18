import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const initialState = [
  { id: "1gf", title: "play cricket", completed: false },
  { id: "2ff", title: "edit vedio", completed: true },
  { id: "3ef", title: "play game", completed: false },
];

export const todoSlice = createSlice({
  name: "todos",
  initialState: initialState,
  reducers: {
    addTodo: (state, action) => {
      // console.log(state);

      console.log("action AddTodo Payload se id lege", action); // Redux me action ek object hota hai, aur uske andar hamesha ek payload hota hai jo main data ko hold karta hai. Hum sirf payload ki value access karte hain, type ko alag se specify karne ki zarurat nahi hoti.  Ye thoda alag hai useReducer se, jisme hume type manually dena padta tha.

      state.push(action.payload); // Naye todo ko array mein push kar rahe hain

      // return [...state, action.payload]; // nayi todo item ko add karne ka immutable tarika. aisa  bhi add kar sakte hai
    },

    removeTodo: (state, action) => {
      console.log("action RemoveTodo Payload se id lege", action);

      // state ke andar se kisi item ko remove karne ka tarika
      // immutable tarika se remove karne ka
      return state.filter((item) => item.id !== action.payload.id);

      // mutable tarika se remove karne ka
      // const index = state.findIndex((item) => item.id === action.payload);
      // if (index !== -1) {
      //   state.splice(index, 1); // ✅ valid mutation
      // }
    },

    toggleTodo: (state, action) => {
      console.log("action ToggloeTodo Payload se id lege ", action);

      // imutable tarika se toggle karne ka
      // return state.map((item) =>
      //   item.id === action.payload.id
      //     ? { ...item, completed: !item.completed }
      //     : item
      // );

      // return state.map((item) => {
      //   if (item.id === action.payload.id) {
      //     // ID match hone par `completed` toggle kar rahe hain
      //     return { ...item, completed: !item.completed };
      //   }
      //   // ID match nahi hui, to item waise ka waise return karo
      //   return item;
      // });

      // mutable tarika se toggle karne ka
      // state ke har item ko loop karke toggle karna
      state.forEach((item) => {
        if (item.id === action.payload.id) {
          item.completed = !item.completed; // `completed` ko toggle karna
        }
      });

      // Dono tarika hai toggle karne ka map and forEach jo best lage us se kar sakte hai.
      //   state.map((item) =>
      //     item.id === action.payload.id
      //       ? { ...item, completed: !item.completed }
      //       : item
      //   );

      // return state;
    },

    // ✅ UPDATE TODO (title update)
    updateTodo: (state, action) => {
      // mutable codea
      // const { id, newTitle } = action.payload;
      // const todo = state.find((item) => item.id === id);
      // if (todo) {
      //   todo.title = newTitle;
      // }

      //immutable code
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload } : item,
      );
    },

    // ✅ CLEAR ALL TODOS
    clearAll: (state) => {
      // immutable code
      return [];

      // mutable lagta hai, par valid hai
      //  state.length = 0;
    },
  },
});
console.log(todoSlice.actions);
export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions;

export default todoSlice.reducer;
