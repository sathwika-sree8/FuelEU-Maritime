import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { BankSurplusUseCase } from '../../../core/application/bankSurplusUseCase';
import { ApplyBankedUseCase } from '../../../core/application/applyBankedUseCase';
import { ComplianceRepository } from '../../outbound/postgres/complianceRepository';

const router = Router();
const prisma = new PrismaClient();

const complianceRepository = new ComplianceRepository(prisma);
const bankSurplusUseCase = new BankSurplusUseCase();
const applyBankedUseCase = new ApplyBankedUseCase();

// POST /banking/bank
router.post('/bank', async (req, res) => {
  try {
    const { shipId, year, amount } = req.body;

    if (!shipId || !year || amount === undefined) {
      return res.status(400).json({ error: 'shipId, year, and amount are required' });
    }

    bankSurplusUseCase.execute({ shipId, year, amount }, 0); // CB validation handled in use case

    await complianceRepository.bankSurplus({ shipId, year, amount });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to bank surplus' });
  }
});

// POST /banking/apply
router.post('/apply', async (req, res) => {
  try {
    const { shipId, year, amount } = req.body;

    if (!shipId || !year || amount === undefined) {
      return res.status(400).json({ error: 'shipId, year, and amount are required' });
    }

    const availableBanked = await complianceRepository.getBankedAmount(shipId, year);

    applyBankedUseCase.execute({ shipId, year, amount }, availableBanked);

    await complianceRepository.applyBanked({ shipId, year, amount });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to apply banked surplus' });
  }
});

export { router as bankingRouter };
