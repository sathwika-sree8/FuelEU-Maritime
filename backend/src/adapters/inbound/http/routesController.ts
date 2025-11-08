import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { GetRoutesUseCase } from '../../../core/application/getRoutesUseCase';
import { ComputeComparisonUseCase } from '../../../core/application/computeComparisonUseCase';
import { RouteRepository } from '../../outbound/postgres/routeRepository';

const router = Router();
// NOTE: creating PrismaClient here is fine for small dev projects,
// but in production prefer a single client instance reused across modules.
const prisma = new PrismaClient();

const routeRepository = new RouteRepository(prisma);
const getRoutesUseCase = new GetRoutesUseCase(routeRepository);
const computeComparisonUseCase = new ComputeComparisonUseCase();

/**
 * Helper: parse filters safely
 */
function parseFilters(query: any) {
  const vesselType = typeof query.vesselType === 'string' && query.vesselType.trim() !== '' ? query.vesselType.trim() : undefined;
  const fuelType = typeof query.fuelType === 'string' && query.fuelType.trim() !== '' ? query.fuelType.trim() : undefined;
  const year = query.year !== undefined ? Number(query.year) : undefined;
  return { vesselType, fuelType, year: Number.isFinite(year) ? year : undefined };
}

// GET /routes
router.get('/', async (req, res) => {
  try {
    const filters = parseFilters(req.query);
    console.log('GET /routes - filters:', filters);

    // Defensive: inspect repository so we can see available methods (helps debugging model mismatch)
    console.log('RouteRepository keys:', Object.keys(Object.getPrototypeOf(routeRepository)));

    const routes = await getRoutesUseCase.getRoutes(filters);

    return res.json(routes);
  } catch (error: any) {
    // LOG FULL ERROR to server console (very important for debugging)
    console.error('GET /routes - error:', error && (error.stack || error.message || error));

    // Return debug details temporarily to help find the issue (remove in production)
    return res.status(500).json({
      error: 'Failed to fetch routes',
      debug: {
        message: error?.message,
        code: error?.code,
        // limit stack to first lines to avoid overly verbose responses
        stack: error?.stack?.split('\n').slice(0, 8),
      },
    });
  }
});

// POST /routes/:id/baseline
router.post('/:id/baseline', async (req, res) => {
  try {
    const routeId = String(req.params.id);
    await getRoutesUseCase.setBaseline(routeId);
    return res.json({ success: true });
  } catch (error: any) {
    console.error('POST /routes/:id/baseline error:', error && (error.stack || error.message || error));
    return res.status(500).json({ error: 'Failed to set baseline', debug: { message: error?.message } });
  }
});

// GET /routes/comparison
router.get('/comparison', async (req, res) => {
  try {
    const routes = await getRoutesUseCase.getRoutes();
    const comparison = computeComparisonUseCase.execute(routes);
    return res.json(comparison);
  } catch (error: any) {
    console.error('GET /routes/comparison error:', error && (error.stack || error.message || error));
    return res.status(500).json({ error: 'Failed to compute comparison', debug: { message: error?.message } });
  }
});

export { router as routesRouter };
