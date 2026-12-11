import { Router } from 'express';
import { loginRouter } from './loginRouter.js';
import { createUserRouter } from './createUserRouter.js';
const router = Router();

// pagina principal
router.get('/', (req, res) => {
  res.json({ message: 'Hello world' });
});

router.use('/login', loginRouter);
router.use('/users', createUserRouter);

export { router };
