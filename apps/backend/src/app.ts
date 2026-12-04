import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";
import express from "express";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes.js";
import organizationRoutes from "./routes/organizationRoutes.js";

const app = express();

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

app.use(clerkMiddleware({
  authorizedParties: [FRONTEND_URL]
}));

app.get("/api/health", (_req, res) => {
  res.json({
    message: "Pixell River Financial API is running",
  });
});

app.use("/api", employeeRoutes);
app.use("/api", organizationRoutes);

export default app;
