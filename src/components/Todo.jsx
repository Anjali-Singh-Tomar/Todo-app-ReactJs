import { useEffect, useState } from "react";
import styles from "./todo.module.css";
import Form from "./Form";
import Todolist from "./Todolist";
import Footer from "./Footer";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const completedTodo = todos.filter((todo) => todo.done).length;
  const totalTodos = todos.length;
  return (
    <div className={styles.container}>
      <Form todos={todos} setTodos={setTodos} />
      <Todolist todos={todos} setTodos={setTodos} />
      <Footer completedTodo={completedTodo} totalTodos={totalTodos} />
    </div>
  );
}
