import express from 'express';
import { sendContactEmail } from '../controllers/contactController';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3 
});

router.post('/', contactLimiter, sendContactEmail);

export default router;