import { Schema, model, Document } from 'mongoose';
import bcrypt from 'bcrypt';

export interface IUsuario extends Document {
  nome: string;
  email: string;
  senha: string;
  role: 'admin' | 'user';
  ativo: boolean;
  compararSenha(senha: string): Promise<boolean>;
}

const usuarioSchema = new Schema<IUsuario>(
  {
    nome:  { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    senha: { type: String, required: true, select: false },
    role:  { type: String, enum: ['admin', 'user'], default: 'user' },
    ativo: { type: Boolean, default: true },
  },
  { timestamps: true },
);

usuarioSchema.pre('save', async function () {
  if (!this.isModified('senha')) return;
  this.senha = await bcrypt.hash(this.senha, 10);
});

usuarioSchema.methods.compararSenha = function (senha: string): Promise<boolean> {
  return bcrypt.compare(senha, this.senha);
};

export const Usuario = model<IUsuario>('Usuario', usuarioSchema);
