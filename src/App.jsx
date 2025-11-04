import "./App.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Todo from "./component/Todo";
import { addToTodos, removeFromTodos } from "./Store/slice";
import { BsPlusCircle } from "react-icons/bs";

const App = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.todos);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return; 

    dispatch(
      addToTodos({
        id: Math.floor(Math.random() * 10000), 
        text: text.trim(),
        status: "incomplete", 
      })
    );

    setText(""); 
  };

  const handleEdit = (id) => {
    const existingTodo = todos.find((todo) => todo.id === id);
    if (!existingTodo) return;
    setText(existingTodo.text);
    dispatch(removeFromTodos(id));
  };

  return (
    <div className="app">
      <div className="content">
        <div className="header">
          <span className="title">Todo List</span>
        </div>

        <div className="add">
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            type="text"
            placeholder="Enter a task"
          />
          <button onClick={handleAdd}>
            <BsPlusCircle />
            <span>Add</span>
          </button>
        </div>

        <div className="main">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <Todo key={todo.id} todo={todo} handleEdit={handleEdit} />
            ))
          ) : (
            <p>No todos yet. Add one!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
