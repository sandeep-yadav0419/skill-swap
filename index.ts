import { Router } from 'express';
import authRoutes from './auth.routes';

const router = Router();

router.use('/auth', authRoutes);

router.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'SkillSwap AI API is healthy', timestamp: new Date() });
});

export default router;
