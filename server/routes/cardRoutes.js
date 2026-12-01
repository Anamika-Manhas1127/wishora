import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { createCard, deleteCard, getCard, getPublicCard, listCards, updateCard } from '../controllers/cardController.js';
import { requireOwner } from '../middleware/ownerAuth.js';

const router = Router();
const validateCard = [
  body('recipient').trim().notEmpty().withMessage('Recipient name is required.').isLength({ max: 80 }),
  body('sender').optional().isString().isLength({ max: 80 }),
  body('title').optional().isString().isLength({ max: 100 }),
  body('message').trim().notEmpty().withMessage('A personal message is required.').isLength({ max: 1200 }),
  body('occasion').isIn(['Birthday', 'Anniversary', 'Friendship', 'Festivals', 'Congratulations', 'Thank You', "Valentine's Day", 'Graduation', 'Good Luck', 'Custom']),
  body('template').isString().notEmpty(),
  body('theme').optional().isString(),
  body('font').optional().isString(),
  body('fontSize').optional().isInt({ min: 14, max: 30 }),
  body('alignment').optional().isIn(['left', 'center', 'right']),
  body('animation').optional().isString(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    next();
  }
];

router.get('/public/:id', getPublicCard);
router.use(requireOwner);
router.get('/', listCards);
router.post('/', validateCard, createCard);
router.get('/:id', getCard);
router.put('/:id', validateCard, updateCard);
router.delete('/:id', deleteCard);

export default router;
