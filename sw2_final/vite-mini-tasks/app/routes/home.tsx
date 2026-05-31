import type { Route } from "./+types/home";
import Header from "../components/Header";
import TaskList from "../components/TaskList";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Мои задачи" },
    {
      name: "description",
      content: "Сравнение Vite + React Router и Next.js + Turbopack",
    },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <TaskList />
    </div>
  );
}
