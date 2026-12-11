import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { campanhaSchema } from './instituicoes-schema';
import type { Campanha } from './rede-solidaria';
export const listarCampanhas = createServerFn({ method: 'GET' }).handler(async (): Promise<Campanha[]> => {
  const url = process.env['SUPABASE_URL']; const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Não foi possível conectar às campanhas.');
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, { ...init, headers }); } } });
  const { data, error } = await client.from('campanhas').select('id,instituicao_nome,bairro,titulo,categoria,descricao,meta,arrecadado').order('created_at', { ascending: false }).limit(100);
  if (error) throw new Error('Não foi possível carregar as campanhas. Tente novamente.');
  return (data ?? []).map(c => ({ id: c.id, instituicaoId: '', instituicaoNome: c.instituicao_nome, bairro: c.bairro, ...campanhaSchema.parse(c), arrecadado: c.arrecadado }));
});
