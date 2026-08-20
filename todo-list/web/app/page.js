import { TodoApp } from '../components/TodoApp';
import { getTodos } from '../lib/api';

export default async function HomePage() {
  const todos = await getTodos();

  return (
    <main>
      <TodoApp initialTodos={todos} />
    </main>
  );
}
