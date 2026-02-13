import styles from "./todoitem.module.css";

export default function TodoItem({ item, todos, setTodos }) {
  function handleDelete(item) {
    setTodos(todos.filter((todo) => todo !== item));
  }
  function handleDone(name) {
    console.log("done for", name);
    const newArray = todos.map((todo) =>
      todo.event === name ? { ...todo, done: !todo.done } : todo,
    );
    setTodos(newArray);
    console.log(todos);
  }
  const className = item.done ? styles.completed : "";
  return (
    <>
      <li className={styles.item}>
        <span className={className} onClick={() => handleDone(item.event)}>
          {item.event}
        </span>
        <span>
          <button
            className={styles.deleteButton}
            onClick={() => handleDelete(item)}
          >
            x
          </button>
        </span>
      </li>
    </>
  );
}
