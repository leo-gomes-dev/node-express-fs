import { userService } from './userService.js';

export const authService = {
  async authenticate(email, password) {
    const user = await userService.findByEmail(email);

    if (!user || user.password !== password) {
      throw new Error('E-mail ou senha inválidos!');
    }

    return {
      id: user.id,
      email: user.email,
    };
  },
};
