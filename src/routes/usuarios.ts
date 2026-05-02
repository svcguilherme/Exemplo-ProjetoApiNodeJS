import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { Usuario } from '../models/Usuario';

const router = Router();

router.use(authMiddleware);

// GET /usuarios — lista todos
router.get('/', async (_req: AuthRequest, res: Response): Promise<void> => {
  const usuarios = await Usuario.find().select('-senha');
  res.json(usuarios);
});

// GET /usuarios/:id — busca por id
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const usuario = await Usuario.findById(req.params.id).select('-senha');
  if (!usuario) {
    res.status(404).json({ error: 'Usuário não encontrado.' });
    return;
  }
  res.json(usuario);
});

// POST /usuarios — cria novo usuário
router.post('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const { nome, email, senha, role } = req.body as {
    nome?: string;
    email?: string;
    senha?: string;
    role?: 'admin' | 'user';
  };

  if (!nome || !email || !senha) {
    res.status(400).json({ error: 'Campos obrigatórios: nome, email, senha.' });
    return;
  }

  const existe = await Usuario.findOne({ email });
  if (existe) {
    res.status(409).json({ error: 'E-mail já cadastrado.' });
    return;
  }

  const usuario = await new Usuario({ nome, email, senha, role }).save();
  res.status(201).json({
    _id: usuario._id,
    nome: usuario.nome,
    email: usuario.email,
    role: usuario.role,
    ativo: usuario.ativo,
  });
});

// PUT /usuarios/:id — atualiza usuário
router.put('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const { nome, email, senha, role, ativo } = req.body as {
    nome?: string;
    email?: string;
    senha?: string;
    role?: string;
    ativo?: boolean;
  };

  const usuario = await Usuario.findById(req.params.id).select('+senha');
  if (!usuario) {
    res.status(404).json({ error: 'Usuário não encontrado.' });
    return;
  }

  if (nome  !== undefined) usuario.nome  = nome;
  if (email !== undefined) usuario.email = email;
  if (role  !== undefined) usuario.role  = role as 'admin' | 'user';
  if (ativo !== undefined) usuario.ativo = ativo;
  if (senha !== undefined) usuario.senha = senha; // pre-save hook faz o hash

  await usuario.save();
  res.json({
    _id: usuario._id,
    nome: usuario.nome,
    email: usuario.email,
    role: usuario.role,
    ativo: usuario.ativo,
  });
});

// DELETE /usuarios/:id — remove usuário
router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const usuario = await Usuario.findByIdAndDelete(req.params.id);
  if (!usuario) {
    res.status(404).json({ error: 'Usuário não encontrado.' });
    return;
  }
  res.status(204).send();
});

export default router;
