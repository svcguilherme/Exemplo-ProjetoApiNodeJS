import { Produto } from '../models/Produto';

// Banco de dados em memória
let produtos: Produto[] = [
  { id: 1, nome: 'Smartphone XYZ', preco: 1999.99, image: 'smartphone.jpg',  descricao: 'Um smartphone moderno com câmera de 108MP, tela AMOLED 120Hz e bateria de 5000mAh.', categoria: 'Eletrônicos', status: 'ativo'   },
  { id: 2, nome: 'SmartWatch XYZ', preco: 999.99,  image: 'smartwatch.jpg',  descricao: 'Smartwatch com monitor cardíaco, GPS integrado e autonomia de 7 dias.',               categoria: 'Eletrônicos', status: 'ativo'   },
  { id: 3, nome: 'Carregador XYZ', preco: 99.99,   image: 'carregador.jpg',  descricao: 'Carregador turbo 65W compatível com USB-C e certificação GaN.',                        categoria: 'Acessórios',  status: 'inativo' },
  { id: 4, nome: 'PowerBank XYZ',  preco: 199.99,  image: 'powerbank.jpg',   descricao: 'PowerBank 20000mAh com carga rápida PD 45W e display LED.',                            categoria: 'Acessórios',  status: 'ativo'   },
  { id: 5, nome: 'Fone Bluetooth', preco: 349.99,  image: 'fone.jpg',        descricao: 'Fone over-ear com cancelamento de ruído ativo, autonomia de 40h e codec LDAC.',        categoria: 'Áudio',       status: 'ativo'   },
];

let nextId = 6;

export function getAll(): Produto[] {
  return produtos;
}

export function getById(id: number): Produto | undefined {
  return produtos.find((p) => p.id === id);
}

export function create(data: Omit<Produto, 'id'>): Produto {
  const novoProduto: Produto = { id: nextId++, ...data };
  produtos.push(novoProduto);
  return novoProduto;
}

export function update(id: number, data: Partial<Omit<Produto, 'id'>>): Produto | null {
  const index = produtos.findIndex((p) => p.id === id);
  if (index === -1) return null;
  produtos[index] = { ...produtos[index], ...data };
  return produtos[index];
}

export function remove(id: number): boolean {
  const index = produtos.findIndex((p) => p.id === id);
  if (index === -1) return false;
  produtos.splice(index, 1);
  return true;
}
