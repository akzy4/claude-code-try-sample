import { v4 as uuidv4 } from "uuid";
import { Task, CreateTaskDto, UpdateTaskDto } from "./types";

const tasks: Map<string, Task> = new Map();

export function getAllTasks(): Task[] {
  return Array.from(tasks.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getTaskById(id: string): Task | undefined {
  return tasks.get(id);
}

export function createTask(dto: CreateTaskDto): Task {
  const now = new Date().toISOString();
  const task: Task = {
    id: uuidv4(),
    title: dto.title,
    description: dto.description,
    completed: false,
    dueDate: dto.dueDate,
    createdAt: now,
    updatedAt: now,
  };
  tasks.set(task.id, task);
  return task;
}

export function updateTask(id: string, dto: UpdateTaskDto): Task | null {
  const task = tasks.get(id);
  if (!task) return null;

  const updated: Task = {
    ...task,
    ...dto,
    id: task.id,
    createdAt: task.createdAt,
    updatedAt: new Date().toISOString(),
  };
  tasks.set(id, updated);
  return updated;
}

export function deleteTask(id: string): boolean {
  return tasks.delete(id);
}
