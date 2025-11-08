import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { CreatePoolUseCase } from '../../../core/application/createPoolUseCase';
import { PoolRepository } from '../../outbound/postgres/poolRepository';

const router = Router();
const prisma = new PrismaClient();

const poolRepository = new PoolRepository(prisma);
const createPoolUseCase = new CreatePoolUseCase();

// GET /pools/adjusted-cb?year
router.get('/adjusted-cb', async (req, res) => {
  try {
    const year = parseInt(req.query.year as string);

    if (!year) {
      return res.status(400).json({ error: 'year is required' });
    }

    const adjustedCbs = await poolRepository.getAdjustedCb(year);

    const members = Object.entries(adjustedCbs).map(([shipId, adjustedCb]) => ({
      shipId,
      adjustedCbBefore: adjustedCb,
      adjustedCbAfter: 0,
    }));

    res.json(members);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get adjusted CB' });
  }
});

// POST /pools
router.post('/', async (req, res) => {
  try {
    const { members, year } = req.body;

    if (!members || !year) {
      return res.status(400).json({ error: 'members and year are required' });
    }

    const adjustedCbs = await poolRepository.getAdjustedCb(year);
    const shipIds = members.map((m: any) => m.shipId);

    const pool = createPoolUseCase.execute({ members: shipIds }, adjustedCbs);

    await poolRepository.createPool(pool, year);

    res.json(pool);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create pool' });
  }
});

export { router as poolsRouter };
