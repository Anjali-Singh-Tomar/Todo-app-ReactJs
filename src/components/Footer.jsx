import styles from "./footer.module.css";
export default function Footer({ completedTodo, totalTodos }) {
  return (
    <div className={styles.footer}>
      <h1>Total Task: {totalTodos}</h1>
      <h1>Completed Task: {completedTodo}</h1>
    </div>
  );
}
