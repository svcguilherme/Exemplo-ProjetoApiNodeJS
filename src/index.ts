import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/database';
import { runSeed } from './seed';
import authRouter from './routes/auth';
import usuariosRouter from './routes/usuarios';
import produtosRouter from './routes/produtos';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

// Rotas públicas
app.use('/auth', authRouter);

// Rotas protegidas
app.use('/usuarios', usuariosRouter);
app.use('/produtos', produtosRouter);

// Health check
app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'API Node.js com JWT + MongoDB rodando!' });
});

async function bootstrap(): Promise<void> {
  await connectDatabase();
  await runSeed();

  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`\nEndpoints disponíveis:`);
    console.log(`  POST   http://localhost:${PORT}/auth/token`);
    console.log(`  GET    http://localhost:${PORT}/usuarios`);
    console.log(`  POST   http://localhost:${PORT}/usuarios`);
    console.log(`  GET    http://localhost:${PORT}/usuarios/:id`);
    console.log(`  PUT    http://localhost:${PORT}/usuarios/:id`);
    console.log(`  DELETE http://localhost:${PORT}/usuarios/:id`);
    console.log(`  GET    http://localhost:${PORT}/produtos`);
    console.log(`  POST   http://localhost:${PORT}/produtos`);
    console.log(`  GET    http://localhost:${PORT}/produtos/:id`);
    console.log(`  PUT    http://localhost:${PORT}/produtos/:id`);
    console.log(`  DELETE http://localhost:${PORT}/produtos/:id`);
  });
}

bootstrap().catch((err) => {
  console.error('Erro ao iniciar a aplicação:', err);
  process.exit(1);
});
