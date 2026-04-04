import express from "express";
import { Iris } from "./core/runtime";

const app = express();
app.use(express.json());

const iris = new Iris({ mode: "deterministic" });

app.post("/run", async (req, res) => {
  const { input } = req.body;

  const result = await iris.run({ input });

  res.json(result);
});

app.listen(3000, () => {
  console.log("IRIS running on http://localhost:3000");
});
