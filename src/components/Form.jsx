import { useEffect, useState } from "react";
export default function Form({ todos, setTodos }) {
  const [todo, setTodo] = useState({ event: "", done: false });

  function handleSubmit(e) {
    e.preventDefault();
    setTodos([...todos, todo]);
    setTodo({ event: "", done: false });
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        onChange={(e) => setTodo({ event: e.target.value, done: false })}
        value={todo.event}
      />
      <button type="Submit">ADD</button>
    </form>
  );
}
