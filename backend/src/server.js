import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { ENV } from "./lib/env.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const frontendPath = path.join(__dirname, "../../frontend/dist");

app.get("/health", (req, res) => {
  res.json({ message: "backend is healthy" });
});

app.get("/books", (req, res) => {
  res.json({ message: "books endpoint" });
});



app.use(express.static(frontendPath));

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.use((req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});


app.listen(Number(ENV.PORT), () => {
  console.log(`Server running on port ${ENV.PORT}`);
});
