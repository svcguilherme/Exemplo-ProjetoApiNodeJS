import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { Produto } from '../models/Produto';

const router = Router();

router.use(authMiddleware);

// GET /produtos — lista todos
router.get('/', async (_req: AuthRequest, res: Response): Promise<void> => {
  const produtos = await Produto.find();
  res.json(produtos);
});

// GET /produtos/:id — busca por id
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const produto = await Produto.findById(req.params.id);
  if (!produto) {
    res.status(404).json({ error: 'Produto não encontrado.' });
    return;
  }
  res.json(produto);
});

// POST /produtos — cria novo produto
router.post('/', async (req: AuthRequest, res: Response): Promise<void> => {
  const { nome, preco, image, descricao, categoria, status } = req.body as {
    nome?: string;
    preco?: number;
    image?: string;
    descricao?: string;
    categoria?: string;
    status?: 'ativo' | 'inativo';
  };

  if (!nome || preco === undefined || !descricao || !categoria) {
    res.status(400).json({ error: 'Campos obrigatórios: nome, preco, descricao, categoria.' });
    return;
  }

  const produto = await Produto.create({ nome, preco, image, descricao, categoria, status });
  res.status(201).json(produto);
});

// PUT /produtos/:id — atualiza produto
router.put('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!produto) {
    res.status(404).json({ error: 'Produto não encontrado.' });
    return;
  }
  res.json(produto);
});

// DELETE /produtos/:id — remove produto
router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  const produto = await Produto.findByIdAndDelete(req.params.id);
  if (!produto) {
    res.status(404).json({ error: 'Produto não encontrado.' });
    return;
  }
  res.status(204).send();
});

export default router;
