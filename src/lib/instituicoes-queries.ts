import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { listarCampanhas } from './campanhas.functions';
export const campanhasQuery = queryOptions({ queryKey: ['campanhas-publicas'], queryFn: () => listarCampanhas(), staleTime: 0 });
export const contaQuery = queryOptions({ queryKey: ['conta-instituicao'], queryFn: async () => {
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError || !auth.user) throw new Error('Entre na sua conta para continuar.');
  const { data: perfil, error } = await supabase.from('profiles').select('id,nome,telefone,bairro,responsavel').eq('id', auth.user.id).single();
  if (error) throw new Error('Não foi possível carregar o cadastro.');
  return perfil;
} });
