import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

router.get('/work-types', async (_req, res) => {
  try {
    const workTypes = await prisma.workType.findMany({
      orderBy: { name: 'asc' },
    });
    res.json(workTypes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch work types' });
  }
});

export default router;
