import express from "express";
import cors from "cors";
import "dotenv/config";
import vehiclesRouter from "./routes/vehicles.js";
import applicantsRouter from "./routes/applicants.js";

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));

app.get("/", (_req, res) => {
  res.json({ ok: true, service: "PARSU-GPass API" });
});

app.use("/api/vehicles", vehiclesRouter);
app.use("/api/applicants", applicantsRouter);

// Bad JSON body or any unexpected error: short message, details in the log
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ error: "Invalid request", errors: ["Request body is not valid JSON"] });
  res.status(500).json({ error: "Something went wrong" });
});

// Normal server on your laptop; on Vercel, export the app instead
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
}

export default app;
