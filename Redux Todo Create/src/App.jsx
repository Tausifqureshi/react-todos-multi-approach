import React from "react";
import TodoApp from "./components/TodoApp";
import { Provider } from "react-redux";
import store from "./Redux/store";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import "./index.css";

function App() {
  return (
    <Provider store={store}>
     <TodoApp /> 
     <ToastContainer />   
    </Provider>
    
  );
}

export default App;
