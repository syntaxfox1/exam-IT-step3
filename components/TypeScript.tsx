"use client";

import { useState, useEffect } from "react";

type Task = {
  id: number;
  text: string;
  done: boolean;
};

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");

    if (saved) {
      setTasks(JSON.parse(saved));
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, loaded]);

  function addTask() {
    if (!newTask.trim()) return;

    const task: Task = {
      id: Date.now(),
      text: newTask,
      done: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  }

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function resetTasks() {
    setTasks(
      tasks.map((task) => ({
        ...task,
        done: false,
      }))
    );
  }

  const remaining = tasks.filter((task) => !task.done).length;

  return (
    <div style={{
      maxWidth: "500px",
      margin: "40px auto",
      padding: "20px",
      fontFamily: "Arial",
    }}>
      <h1>Список задач</h1>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Новая задача..."
          style={{ flex: 1, padding: "10px" }}
        />

        <button onClick={addTask}>
          Добавить
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px",
              borderBottom: "1px solid #ddd",
            }}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />

            <span style={{
              flex: 1,
              textDecoration: task.done
                ? "line-through"
                : "none",
            }}>
              {task.text}
            </span>

            <button onClick={() => deleteTask(task.id)}>
              Удалить
            </button>
          </div>
        ))}
      </div>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "20px",
      }}>
        <strong>Осталось: {remaining}</strong>

        <button
          onClick={resetTasks}
          style={{
            background: "#e65b19",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Сбросить отметки
        </button>
      </div>
    </div>
  );
}