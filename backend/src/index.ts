import express from "express";
import cors from "cors";
import taskRouter from "./routes/tasks";

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(cors({ origin: /^http:\/\/localhost:\d+$/ }));
app.use(express.json());

app.use("/api/tasks", taskRouter);

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
