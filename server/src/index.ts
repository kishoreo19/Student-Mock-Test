import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import prisma from './db';
import { ensureTallySeeded } from './tallySeed';
import { ensureExcelRolesAndQuestionsSeeded } from './excelSeed';
import apiRoutes from './routes/api';

const app = express();

app.use(cors());
app.use(express.json());

let seedPromise: Promise<void> | null = (async () => {
  await ensureTallySeeded(prisma);
  await ensureExcelRolesAndQuestionsSeeded(prisma);
})();

app.use(async (_req, _res, next) => {
  if (seedPromise) {
    await seedPromise;
    seedPromise = null;
  }
  next();
});

app.use('/api', apiRoutes);

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;
