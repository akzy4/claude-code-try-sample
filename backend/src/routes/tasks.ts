import { Router, Request, Response } from "express";
import * as store from "../taskStore";
import { CreateTaskDto, UpdateTaskDto } from "../types";

type IdParam = { id: string };

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  res.json(store.getAllTasks());
});

router.get("/:id", (req: Request<IdParam>, res: Response) => {
  const task = store.getTaskById(req.params.id);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
});

router.post("/", (req: Request, res: Response) => {
  const dto: CreateTaskDto = req.body;
  if (!dto.title || typeof dto.title !== "string" || dto.title.trim() === "") {
    res.status(400).json({ error: "title is required" });
    return;
  }
const task = store.createTask({ ...dto, title: dto.title.trim() });
  res.status(201).json(task);
});

router.patch("/:id", (req: Request<IdParam>, res: Response) => {
  const dto: UpdateTaskDto = req.body;
  const task = store.updateTask(req.params.id, dto);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
});

router.delete("/:id", (req: Request<IdParam>, res: Response) => {
  const deleted = store.deleteTask(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.status(204).send();
});

export default router;
