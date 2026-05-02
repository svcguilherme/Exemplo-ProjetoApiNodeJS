import { Schema, model, Document } from 'mongoose';

export interface IProduto extends Document {
  nome: string;
  preco: number;
  image: string;
  descricao: string;
  categoria: string;
  status: 'ativo' | 'inativo';
}

const produtoSchema = new Schema<IProduto>(
  {
    nome:      { type: String, required: true, trim: true },
    preco:     { type: Number, required: true, min: 0 },
    image:     { type: String, default: '' },
    descricao: { type: String, required: true },
    categoria: { type: String, required: true },
    status:    { type: String, enum: ['ativo', 'inativo'], default: 'ativo' },
  },
  { timestamps: true },
);

export const Produto = model<IProduto>('Produto', produtoSchema);
