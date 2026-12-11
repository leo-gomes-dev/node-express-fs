import { Router } from 'express';
import { loginController } from './../controllers/loginController.js';

const loginRouter = Router();

loginRouter.get('/', loginController.handle);

export { loginRouter };
