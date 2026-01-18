import { Router } from 'express';
import {
    getAllSakhi,
    createSakhi,
    updateSakhi,
    deleteSakhi,
} from '../controllers/sakhi.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', auth(['admin', 'user']), getAllSakhi);
router.post('/', auth(['admin']), createSakhi);
router.put('/:id', auth(['admin']), updateSakhi);
router.delete('/:id', auth(['admin']), deleteSakhi);

export default router;
