import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/work-types', async (_req, res) => {
  try {
    const workTypes = await prisma.workType.findMany({
      orderBy: { name: 'asc' },
    });
    res.json(workTypes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch work types' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
