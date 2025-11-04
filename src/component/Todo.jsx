
import React from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, removeFromTodos } from "../Store/slice";
import { BsTrash, BsPencil, BsCheckCircle } from "react-icons/bs";
import "./todo.css";

const Todo = ({ todo, handleEdit }) => {
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleDelete = () => {
    dispatch(removeFromTodos(todo.id));
  };

  return (
    <div className="todo">
      <div className={`text ${todo.status === "complete" ? "complete" : ""}`}>
        {todo.text}
      </div>

      <div className="edit">
    
        <button
          className="icon-btn tick-btn"
          onClick={handleToggle}
          aria-label="toggle complete"
          type="button"
        >
          <BsCheckCircle />
        </button>

        
        <div className="icon-btn" onClick={() => handleEdit(todo.id)} role="button" tabIndex={0}>
          <BsPencil />
        </div>

        
        <div className="icon-btn" onClick={handleDelete} role="button" tabIndex={0}>
          <BsTrash />
        </div>
      </div>
    </div>
  );
};

export default Todo;
