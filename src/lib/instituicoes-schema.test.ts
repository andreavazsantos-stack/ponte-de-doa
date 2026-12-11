import { describe, it, expect } from 'vitest';
import { campanhaSchema, perfilSchema } from './instituicoes-schema';
const campanha = { titulo: 'Material escolar', categoria: 'escolar', descricao: '', meta: 50 };
describe('Cadastro institucional e campanhas', () => {
 it('guarda nome telefone bairro e responsável', () => { const perfil = { nome: 'Instituição teste', telefone: '(61) 99999-9999', bairro: 'Gama', responsavel: 'Andrea' }; expect(perfilSchema.parse(perfil)).toEqual(perfil); });
 it('exige responsável no cadastro', () => { expect(perfilSchema.safeParse({ nome: 'Instituição', telefone: '(61) 99999-9999', bairro: 'Gama', responsavel: '' }).success).toBe(false); });
 it('aceita campanha de material escolar com meta inteira positiva', () => { expect(campanhaSchema.parse(campanha).meta).toBe(50); expect(campanhaSchema.safeParse({ ...campanha, meta: 0 }).success).toBe(false); expect(campanhaSchema.safeParse({ ...campanha, meta: 1.5 }).success).toBe(false); });
});
