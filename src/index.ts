import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth';
import produtosRouter from './routes/produtos';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

// Rotas públicas
app.use('/auth', authRouter);

// Rotas protegidas
app.use('/produtos', produtosRouter);

// Health check
app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'API Node.js com JWT rodando!' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`\nEndpoints disponíveis:`);
  console.log(`  POST http://localhost:${PORT}/auth/token   — obtém JWT via app_key`);
  console.log(`  GET  http://localhost:${PORT}/produtos     — lista produtos (requer JWT)`);
  console.log(`  GET  http://localhost:${PORT}/produtos/:id — busca produto por id`);
  console.log(`  POST http://localhost:${PORT}/produtos     — cria produto`);
  console.log(`  PUT  http://localhost:${PORT}/produtos/:id — atualiza produto`);
  console.log(`  DELETE http://localhost:${PORT}/produtos/:id — remove produto`);
});
