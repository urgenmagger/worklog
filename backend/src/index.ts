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

app.get('/api/work-logs', async (req, res) => {
  try {
    const { dateFrom, dateTo } = req.query;
    const where: Record<string, unknown> = {};

    if (dateFrom && typeof dateFrom === 'string') {
      where.date = { ...(where.date as object || {}), gte: new Date(dateFrom) };
    }
    if (dateTo && typeof dateTo === 'string') {
      where.date = { ...(where.date as object || {}), lte: new Date(dateTo) };
    }

    const workLogs = await prisma.workLog.findMany({
      where,
      include: { workType: true },
      orderBy: { date: 'desc' },
    });
    res.json(workLogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch work logs' });
  }
});

app.post('/api/work-logs', async (req, res) => {
  try {
    const { date, workTypeId, volume, performerName } = req.body;

    if (!date) {
      res.status(400).json({ error: 'date is required' });
      return;
    }
    if (!workTypeId) {
      res.status(400).json({ error: 'workTypeId is required' });
      return;
    }
    if (volume === undefined || volume === null || typeof volume !== 'number' || volume <= 0) {
      res.status(400).json({ error: 'volume must be a positive number' });
      return;
    }
    if (!performerName) {
      res.status(400).json({ error: 'performerName is required' });
      return;
    }

    const workLog = await prisma.workLog.create({
      data: {
        date: new Date(date),
        workTypeId,
        volume,
        performerName,
      },
      include: { workType: true },
    });
    res.status(201).json(workLog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create work log' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
