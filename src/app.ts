import express from "express";

import { env } from "./config/env.js";

import { createPatientModule } from "./patients/patient.module.js";
import { createUserModule } from "./users/user.module.js";

import { errorMiddleware } from "./middlewares/error.middleware.js";
import { createEvaluationModule } from "./evaluations/evaluation.module.js";

// Inicialización
const app = express();

// Middlewares globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP Logger
app.use((req, res, next) => {
  res.on("finish", () => {
    console.log(
      `[HTTP] ${req.method} ${req.originalUrl} -> ${res.statusCode}`,
    );
  });

  next();
});

// Modules
app.use("/api/patients", createPatientModule());
app.use("/api/users", createUserModule());
app.use("/api/evaluations", createEvaluationModule());

// Error handling (siempre al final)
app.use(errorMiddleware);

// Server
app.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});

export default app;
