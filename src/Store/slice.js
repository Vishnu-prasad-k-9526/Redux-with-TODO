// Store/slice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [
    // Example: { id: 1, text: 'create redux app', status: 'incomplete' }
  ],
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addToTodos(state, action) {
      state.todos.push(action.payload);
    },
    removeFromTodos(state, action) {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    },
    toggleTodo(state, action) {
      const id = action.payload;
      const todo = state.todos.find((t) => t.id === id);
      if (todo) {
        // toggle between 'incomplete' and 'complete'
        todo.status = todo.status === "complete" ? "incomplete" : "complete";
      }
    },
    // optional: editTodo, etc.
  },
});

export const { addToTodos, removeFromTodos, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;
