import { z } from 'zod';
import { BAIRROS } from './rede-solidaria';
export const perfilSchema = z.object({ nome: z.string().trim().min(1).max(100), telefone: z.string().trim().min(10).max(30), bairro: z.string().refine(b => BAIRROS.includes(b)), responsavel: z.string().trim().min(1).max(100) });
export const campanhaSchema = z.object({ titulo: z.string().trim().min(1).max(60), categoria: z.enum(['alimentos','roupas','higiene','escolar','outros']), descricao: z.string().trim().max(200), meta: z.number().int().positive() });
