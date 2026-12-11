import { Router } from 'express';
import { createUserController } from './../controllers/createUserController.js';

const createUserRouter = Router();

createUserRouter.post('/', createUserController.handle);

export { createUserRouter };
