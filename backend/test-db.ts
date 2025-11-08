import { PrismaClient } from '@prisma/client';
(async function () {
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log('Connected. Delegates:', Object.keys(prisma).filter(k => !k.startsWith('$')));
    // If you have route delegate try a quick findMany (non-destructive)
    if ((prisma as any).route || (prisma as any).routes) {
      const delegate = (prisma as any).route ?? (prisma as any).routes;
      const rows = await delegate.findMany({ take: 3 });
      console.log('Sample rows:', rows.slice(0, 3));
    } else {
      console.warn('No route delegate present - check prisma/schema.prisma model name.');
    }
  } catch (e) {
    console.error('DB test error:', e && (e.stack || e.message || e));
  } finally {
    await prisma.$disconnect();
  }
})();
