import TodoItem from "./TodoItem";

export default function Todolist({ todos, setTodos }) {
  const sortedTodos = todos
    .slice()
    .sort((a, b) => Number(a.done) - Number(b.done));
  return (
    <ul>
      {sortedTodos.map((item) => (
        <TodoItem
          key={item.event}
          item={item}
          todos={todos}
          setTodos={setTodos}
        />
      ))}
    </ul>
  );
}
