import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { ComputeCBUseCase } from '../../../core/application/computeCBUseCase';
import { RouteRepository } from '../../outbound/postgres/routeRepository';
import { ComplianceRepository } from '../../outbound/postgres/complianceRepository';

const router = Router();
const prisma = new PrismaClient();

const routeRepository = new RouteRepository(prisma);
const complianceRepository = new ComplianceRepository(prisma);
const computeCBUseCase = new ComputeCBUseCase();

// GET /compliance/cb?shipId&year
router.get('/cb', async (req, res) => {
  try {
    const shipId = req.query.shipId as string;
    const year = parseInt(req.query.year as string);

    if (!shipId || !year) {
      return res.status(400).json({ error: 'shipId and year are required' });
    }

    // For simplicity, assume shipId corresponds to routeId
    const route = await routeRepository.findById(shipId);
    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }

    const cb = computeCBUseCase.execute(route);

    // Save compliance record
    await complianceRepository.saveCompliance({
      id: 0, // Will be set by DB
      shipId,
      year,
      cbGco2eq: cb,
    });

    res.json({ cb });
  } catch (error) {
    res.status(500).json({ error: 'Failed to compute CB' });
  }
});

// GET /compliance/adjusted-cb?shipId&year
router.get('/adjusted-cb', async (req, res) => {
  try {
    const shipId = req.query.shipId as string;
    const year = parseInt(req.query.year as string);

    if (!shipId || !year) {
      return res.status(400).json({ error: 'shipId and year are required' });
    }

    const compliance = await complianceRepository.getCompliance(shipId, year);
    const banked = await complianceRepository.getBankedAmount(shipId, year);

    if (!compliance) {
      return res.status(404).json({ error: 'Compliance record not found' });
    }

    const adjustedCb = compliance.cbGco2eq + banked;

    res.json({
      shipId,
      adjustedCb,
      cbBefore: compliance.cbGco2eq,
      applied: banked,
      cbAfter: adjustedCb,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get adjusted CB' });
  }
});

export { router as complianceRouter };
