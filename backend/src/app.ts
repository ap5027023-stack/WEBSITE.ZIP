// src/app.ts
// Architecture scaffold only — Express app instance & global middleware wiring.
// Route registration, controllers, and business logic are intentionally
// NOT implemented here yet (see README.md for the planned API surface).

import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import authRoutes from "./routes/auth.routes";
import { errorHandler } from "./middlewares/error.middleware";

const app: Application = express();

// --- Global middleware (config only, no route logic) ---
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Static file serving for uploaded assets ---
app.use('/uploads', express.static('uploads'));



// --- Routes will be mounted here in the next phase ---
app.use(errorHandler);
//      app.use('/api/v1/products', productRoutes);
//      app.use('/api/v1/orders', orderRoutes);
//      ...

// --- Global error handler will be added here in the next phase ---

export default app;
