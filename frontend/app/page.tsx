"use client";

import { useEffect, useState, useCallback } from "react";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { EditTaskDialog } from "@/components/EditTaskDialog";
import { api } from "@/lib/api";
import { Task, CreateTaskDto, UpdateTaskDto } from "@/types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      const data = await api.getTasks();
      setTasks(data);
      setError(null);
    } catch {
      setError("タスクの取得に失敗しました。バックエンドが起動しているか確認してください。");
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  async function handleCreate(dto: CreateTaskDto) {
    const task = await api.createTask(dto);
    setTasks((prev) => [task, ...prev]);
  }

  async function handleToggle(task: Task) {
    const updated = await api.updateTask(task.id, { completed: !task.completed });
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleUpdate(id: string, dto: UpdateTaskDto) {
    const updated = await api.updateTask(id, dto);
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function handleDelete(id: string) {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">タスク管理</h1>
          <p className="text-muted-foreground mt-1">タスクを追加して管理しましょう</p>
        </div>

        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <TaskForm onSubmit={handleCreate} />
        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onEdit={setEditingTask}
          onDelete={handleDelete}
        />

        <EditTaskDialog
          task={editingTask}
          open={editingTask !== null}
          onClose={() => setEditingTask(null)}
          onSave={handleUpdate}
        />
      </div>
    </main>
  );
}
