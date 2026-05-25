import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

router.get('/work-logs', async (req, res) => {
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

router.post('/work-logs', async (req, res) => {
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

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      res.status(400).json({ error: 'date must be a valid date' });
      return;
    }

    const workType = await prisma.workType.findUnique({ where: { id: workTypeId } });
    if (!workType) {
      res.status(404).json({ error: 'Work type not found' });
      return;
    }

    const workLog = await prisma.workLog.create({
      data: {
        date: parsedDate,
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

router.delete('/work-logs/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await prisma.workLog.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ message: 'Work log not found' });
      return;
    }

    await prisma.workLog.delete({ where: { id } });
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete work log' });
  }
});

export default router;
