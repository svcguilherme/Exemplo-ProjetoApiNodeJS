import { Usuario } from './models/Usuario';
import { Produto } from './models/Produto';

export async function runSeed(): Promise<void> {
  // Admin
  const adminExiste = await Usuario.findOne({ email: 'admin@admin.com' });
  if (!adminExiste) {
    await Usuario.create({
      nome: 'Administrador',
      email: 'admin@admin.com',
      senha: 'Admin@123',
      role: 'admin',
    });
    console.log('Seed: usuário admin criado.');
  }

  // Produtos de exemplo
  const total = await Produto.countDocuments();
  if (total === 0) {
    await Produto.insertMany([
      { nome: 'Smartphone XYZ', preco: 1999.99, image: 'smartphone.jpg',  descricao: 'Smartphone moderno com câmera 108MP, tela AMOLED 120Hz e bateria 5000mAh.', categoria: 'Eletrônicos', status: 'ativo'   },
      { nome: 'SmartWatch XYZ', preco: 999.99,  image: 'smartwatch.jpg',  descricao: 'Smartwatch com monitor cardíaco, GPS integrado e autonomia de 7 dias.',       categoria: 'Eletrônicos', status: 'ativo'   },
      { nome: 'Carregador XYZ', preco: 99.99,   image: 'carregador.jpg',  descricao: 'Carregador turbo 65W USB-C com certificação GaN.',                             categoria: 'Acessórios',  status: 'inativo' },
      { nome: 'PowerBank XYZ',  preco: 199.99,  image: 'powerbank.jpg',   descricao: 'PowerBank 20000mAh com carga rápida PD 45W e display LED.',                    categoria: 'Acessórios',  status: 'ativo'   },
      { nome: 'Fone Bluetooth', preco: 349.99,  image: 'fone.jpg',        descricao: 'Fone over-ear com cancelamento de ruído ativo, 40h de autonomia, codec LDAC.', categoria: 'Áudio',       status: 'ativo'   },
    ]);
    console.log('Seed: produtos de exemplo criados.');
  }
}
