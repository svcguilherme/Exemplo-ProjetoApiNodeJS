import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const router = Router();

/**
 * POST /auth/token
 * Body: { "email": "admin@admin.com", "password": "Admin@123" }
 * Retorna um JWT se as credenciais forem válidas.
 */
router.post('/token', (req: Request, res: Response): void => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (
    !email ||
    !password ||
    email !== process.env.ADMIN_EMAIL ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    res.status(401).json({ error: 'Credenciais inválidas.' });
    return;
  }

  const secret = process.env.JWT_SECRET as string;
  const expiresIn = (process.env.JWT_EXPIRES_IN ?? '1h') as jwt.SignOptions['expiresIn'];

  const token = jwt.sign({ sub: email, role: 'admin' }, secret, { expiresIn });

  res.json({ access_token: token, token_type: 'Bearer', expires_in: expiresIn });
});

export default router;
