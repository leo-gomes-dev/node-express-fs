import { userService } from '../services/userService.js';

export const createUserController = {
  async handle(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          error: 'email ou senha invalidos',
        });
      }

      const user = await userService.create({ email, password });

      return res.status(201).json({ user });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  },
};
