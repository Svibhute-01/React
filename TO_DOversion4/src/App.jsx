import Addtodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TOdoitems from "./components/todoItems";
import Welcome from "./components/welcomMsg";

import "./App.css";
import { useState } from "react";
function App() {
  const itodoItems = [];

let [todoItems, setTodoItems] = useState([]);

const onNewItem = (itemName, itemdate) => {
 

  let ItemsToAdd = { name: itemName, date: itemdate };
  let newToDoItems = [...todoItems, ItemsToAdd]; // use current state
  setTodoItems(newToDoItems);
};


  const handleDeleteClick = (toDoItemName) => {
    const newToDoItems=todoItems.filter((item)=>item.name !==toDoItemName);
    setTodoItems(newToDoItems);
    console.log(`Item deleted ${toDoItemName}`);
  };

  return (
    <center className="todo-container">
      <AppName></AppName>

      <div className="container text-center">
        <Addtodo onAddbtn={onNewItem}></Addtodo>
        {todoItems.length === 0 && <Welcome></Welcome>}
        <TOdoitems
          todoItems={todoItems}
          onDeleteClick={handleDeleteClick}
        ></TOdoitems>
      </div>
    </center>
  );
}

export default App;
