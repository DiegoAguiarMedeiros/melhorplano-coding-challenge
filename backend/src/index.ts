import express from "express";
import cors from "cors";
import planRoutes from "./routes/planRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/plans", planRoutes);

app.get("/healthcheck", (req, res) => {
  res.status(200).json({ status: "ok" });
});
setInterval(() => {
  const mem = process.memoryUsage();

  console.log("📊 Memória:");
  console.log(`RSS: ${(mem.rss / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Heap Total: ${(mem.heapTotal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Heap Used: ${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB`);
  console.log(`External: ${(mem.external / 1024 / 1024).toFixed(2)} MB`);
  console.log("-------------------------");
}, 5000);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend rodando na porta ${PORT}`);
});
