import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { Usuario } from '../models/Usuario';

const router = Router();

/**
 * POST /auth/token
 * Body: { "email": "admin@admin.com", "password": "Admin@123" }
 * Retorna um JWT se as credenciais forem válidas.
 */
router.post('/token', async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    res.status(400).json({ error: 'email e password são obrigatórios.' });
    return;
  }

  const usuario = await Usuario.findOne({ email, ativo: true }).select('+senha');
  if (!usuario) {
    res.status(401).json({ error: 'Credenciais inválidas.' });
    return;
  }

  const senhaValida = await usuario.compararSenha(password);
  if (!senhaValida) {
    res.status(401).json({ error: 'Credenciais inválidas.' });
    return;
  }

  const secret = process.env.JWT_SECRET as string;
  const expiresIn = (process.env.JWT_EXPIRES_IN ?? '1h') as jwt.SignOptions['expiresIn'];

  const token = jwt.sign(
    { sub: usuario._id.toString(), role: usuario.role },
    secret,
    { expiresIn },
  );

  res.json({ access_token: token, token_type: 'Bearer', expires_in: expiresIn });
});

export default router;
