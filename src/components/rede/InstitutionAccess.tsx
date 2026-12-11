import { Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useInstitutionSession } from '@/lib/session-context';
export function InstitutionAccess(){const {user,loading}=useInstitutionSession();const navigate=useNavigate();const queryClient=useQueryClient();async function signOut(){await queryClient.cancelQueries();queryClient.clear();const {error}=await supabase.auth.signOut();if(error)return void toast.error('Não foi possível sair. Tente novamente.');await navigate({to:'/auth',replace:true});}return <div className="flex shrink-0 items-center gap-1">{!loading&&<Button variant="outline" size="sm" asChild><Link to={user?'/painel':'/auth'}>{user?'Minha instituição':'Acesso institucional'}</Link></Button>}{user&&<Button variant="ghost" size="icon" title="Sair da conta" aria-label="Sair da conta" onClick={signOut}><LogOut/></Button>}</div>}
