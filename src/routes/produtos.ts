import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import * as db from '../data/produtos';
import { Produto } from '../models/Produto';

const router = Router();

// Aplica autenticação em todas as rotas de produtos
router.use(authMiddleware);

// GET /produtos — lista todos
router.get('/', (_req: AuthRequest, res: Response): void => {
  res.json(db.getAll());
});

// GET /produtos/:id — busca por id
router.get('/:id', (req: AuthRequest, res: Response): void => {
  const id = Number(req.params.id);
  const produto = db.getById(id);
  if (!produto) {
    res.status(404).json({ error: 'Produto não encontrado.' });
    return;
  }
  res.json(produto);
});

// POST /produtos — cria novo produto
router.post('/', (req: AuthRequest, res: Response): void => {
  const { nome, preco, image, descricao, categoria, status } = req.body as Omit<Produto, 'id'>;

  if (!nome || preco === undefined || !descricao || !categoria || !status) {
    res.status(400).json({ error: 'Campos obrigatórios: nome, preco, descricao, categoria, status.' });
    return;
  }

  const novo = db.create({ nome, preco, image: image ?? '', descricao, categoria, status });
  res.status(201).json(novo);
});

// PUT /produtos/:id — atualiza produto
router.put('/:id', (req: AuthRequest, res: Response): void => {
  const id = Number(req.params.id);
  const data = req.body as Partial<Omit<Produto, 'id'>>;
  const atualizado = db.update(id, data);
  if (!atualizado) {
    res.status(404).json({ error: 'Produto não encontrado.' });
    return;
  }
  res.json(atualizado);
});

// DELETE /produtos/:id — remove produto
router.delete('/:id', (req: AuthRequest, res: Response): void => {
  const id = Number(req.params.id);
  const removido = db.remove(id);
  if (!removido) {
    res.status(404).json({ error: 'Produto não encontrado.' });
    return;
  }
  res.status(204).send();
});

export default router;
