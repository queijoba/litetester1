import { createClient } from '@supabase/supabase-js';

const DEFAULT_SUPABASE_URL = 'https://jkwlsfkuxaelqjqrirdd.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_3p5Jio7t415Lv75rjEVFCg_rlG3ryfJ';

const url = String(import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL).trim();
const key = String(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_PUBLISHABLE_KEY).trim();

export const isSupabaseConfigured = Boolean(url && key);
export const supabase = isSupabaseConfigured
  ? createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

const requireClient = () => {
  if (!supabase) throw new Error('supabase_not_configured');
  return supabase;
};

const cleanSheetName = item => String(item?.bio?.nome || item?.nome || item?.name || 'Ficha sem nome').trim() || 'Ficha sem nome';
const cleanSheetSystem = item => String(item?.system || 'RPG');
const cleanSheetType = item => String(item?.type || 'pc');
import {getPendingSheetDeletions} from './cloudSheetDeletions.js';
import {sheetId} from './sheetSyncMerge.js';
const cleanLocalId = item => String(item?.id || '').trim();

export async function getSession() {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session || null;
}

export async function signInWithGoogle() {
  const client = requireClient();
  const redirectTo = window.location.origin + window.location.pathname + (new URLSearchParams(window.location.search).get('jornadas')==='1'?'?jornadas=1':'');
  const { data, error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo },
  });
  if (error) throw error;
  return data;
}

export async function signInWithOtp(email) {
  const client = requireClient();
  const redirectTo = window.location.origin + window.location.pathname + (new URLSearchParams(window.location.search).get('jornadas')==='1'?'?jornadas=1':'');
  const { data, error } = await client.auth.signInWithOtp({
    email: String(email || '').trim().toLowerCase(),
    options: { emailRedirectTo: redirectTo },
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const client = requireClient();
  const { error } = await client.auth.signOut();
  if (error) throw error;
}

export function onAuthStateChange(callback) {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session));
  return () => data?.subscription?.unsubscribe?.();
}

export async function getProfile() {
  const client = requireClient();
  const { data: { user }, error: userError } = await client.auth.getUser();
  if (userError) throw userError;
  if (!user) return null;
  const { data, error } = await client.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (error) throw error;
  return data || {
    id: user.id,
    email: user.email || '',
    display_name: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'Jogador',
    avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture || '',
  };
}

export async function getMyAchievements() {
  const client = requireClient();
  const { data: { user }, error: userError } = await client.auth.getUser();
  if (userError) throw userError;
  if (!user) return [];

  const { data, error } = await client
    .from('account_achievements')
    .select('achievement_id,label,name,category,unlocked_at,is_public')
    .eq('user_id', user.id)
    .eq('is_public', true)
    .order('unlocked_at', { ascending: true });
  if (error) throw error;
  return data || [];
}

// A exclusão fica em uma tabela central, acessível em todos os aparelhos.
// Também protege de aplicativos antigos que não conhecem o diário local.
export async function fetchDeletedSheetIds(){
 const client=requireClient();
 const {data:{user},error:userError}=await client.auth.getUser();
 if(userError)throw userError;
 if(!user)throw new Error('not_authenticated');
 const ids=new Set();
 for(let from=0;;from+=500){
  const {data,error}=await client.from('sheet_deletions')
   .select('local_id').eq('owner_id',user.id)
   .order('local_id',{ascending:true}).range(from,from+499);
  if(error)throw error;
  for(const row of data||[])ids.add(String(row.local_id));
  if(!data||data.length<500)break;
 }
 return ids;
}

export async function pushSheets(characters = [], threats = []) {
  const client = requireClient();
  const { data: { user }, error: userError } = await client.auth.getUser();
  if (userError) throw userError;
  if (!user) throw new Error('not_authenticated');

  const pending=new Set([...getPendingSheetDeletions(user.id),...await fetchDeletedSheetIds()]);
  const all = [
    ...(Array.isArray(characters)?characters:[]).map(item => ({ item, type: 'pc' })),
    ...(Array.isArray(threats)?threats:[]).map(item => ({ item, type: item?.type || 'threat' })),
  ].filter(entry => cleanLocalId(entry.item)&&!pending.has(cleanLocalId(entry.item)));

  if (!all.length) return [];

  const rows = all.map(({ item, type }) => ({
    owner_id: user.id,
    local_id: cleanLocalId(item),
    sheet_type: String(type || cleanSheetType(item)),
    system: cleanSheetSystem(item),
    name: cleanSheetName(item),
    payload: item,
    client_updated_at: item?.meta?.updatedAt || item?.updatedAt || item?.meta?.createdAt || item?.createdAt || '1970-01-01T00:00:00.000Z',
  }));

  // Não regravar na nuvem uma versão mais recente que chegou da Jornada pelo DM.
  const {data:currentRows,error:readError}=await client.from('sheets')
    .select('local_id,client_updated_at').eq('owner_id',user.id)
    .in('local_id',rows.map(r=>r.local_id));
  if(readError)throw readError;
  const cloudTimes=new Map((currentRows||[]).map(r=>[r.local_id,Date.parse(r.client_updated_at)||0]));
  const fresh=rows.filter(r=>!cloudTimes.has(r.local_id)||(Date.parse(r.client_updated_at)||0)>cloudTimes.get(r.local_id));
  if(!fresh.length)return [];
  const { data, error } = await client
    .from('sheets')
    .upsert(fresh, { onConflict: 'owner_id,local_id' })
    .select('id,local_id,updated_at');
  if (error) throw error;
  return data || [];
}

export async function pullSheets() {
 const client=requireClient();
 const {data:{user},error:userError}=await client.auth.getUser();
 if(userError)throw userError;
 if(!user)throw new Error('not_authenticated');
 const deleted=new Set([...getPendingSheetDeletions(user.id),...await fetchDeletedSheetIds()]);
 const rows=[];
 for(let from=0;;from+=500){
  const {data,error}=await client.from('sheets')
   .select('local_id,sheet_type,system,name,payload,client_updated_at,updated_at')
   .eq('owner_id',user.id).order('local_id',{ascending:true})
   .range(from,from+499);
  if(error)throw error;
  rows.push(...(data||[]));
  if(!data||data.length<500)break;
 }
 return rows.filter(row=>!deleted.has(String(row.local_id||'')))
  .map(row=>({...row,payload:row.payload||{}}));
}

export async function deleteRemoteSheets(localIds=[]){
 const ids=[...new Set(localIds.map(x=>String(x||'').trim()).filter(Boolean))];
 if(!ids.length)return 0;
 const client=requireClient();
 const {data:{user},error:userError}=await client.auth.getUser();
 if(userError)throw userError;
 if(!user)throw new Error('not_authenticated');
 // Registrar a exclusão PRIMEIRO: outro aparelho não poderá recriar a ficha.
 const {error:journalError}=await client.from('sheet_deletions').upsert(
  ids.map(local_id=>({owner_id:user.id,local_id})),
  {onConflict:'owner_id,local_id'}
 );
 if(journalError)throw journalError;
 const {error}=await client.from('sheets').delete()
  .eq('owner_id',user.id).in('local_id',ids);
 if(error)throw error;
 const {data:remaining,error:checkError}=await client.from('sheets')
  .select('local_id').eq('owner_id',user.id).in('local_id',ids);
 if(checkError)throw checkError;
 if(remaining?.length)throw new Error('cloud_delete_unconfirmed');
 return ids.length;
}

// Compatibilidade: espelhar não significa apagar fichas que só estão na nuvem.
export async function mirrorSheets(characters = [], threats = []) {
 await pushSheets(characters, threats);
 return {rows:await pullSheets(),deletedCount:0};
}

export async function deleteRemoteSheet(localId) {
  return deleteRemoteSheets([localId]);
}

export async function listGroups() {
  const client = requireClient();
  const { data: { user }, error: userError } = await client.auth.getUser();
  if (userError) throw userError;
  if (!user) return [];

  const { data: groups, error } = await client
    .from('groups')
    .select('id,name,owner_id,is_dm,invite_code,created_at,updated_at,description,system,discord_url,whatsapp_url')
    .order('created_at', { ascending: false });
  if (error) throw error;

  const ids = (groups || []).map(group => group.id);
  if (!ids.length) return [];

  let members = [];
  try {
    const { data: { session }, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw sessionError;
    if (!session?.access_token) throw new Error('not_authenticated');

    const { data: result, error: profileError } = await client.functions.invoke('pjlite-group-profiles', {
      body: { groupIds: ids },
      headers: { Authorization: 'Bearer ' + session.access_token },
    });
    if (profileError) throw profileError;
    if (result?.error) throw new Error(String(result.error));
    members = Array.isArray(result?.members) ? result.members : [];
  } catch (profileError) {
    console.warn('Conta Lite: perfis do grupo indisponíveis, usando lista básica', profileError);
    const { data: basicMembers, error: membersError } = await client
      .from('group_members')
      .select('group_id,user_id,role,joined_at')
      .in('group_id', ids);
    if (membersError) throw membersError;
    members = (basicMembers || []).map(member => ({
      groupId: member.group_id,
      userId: member.user_id,
      role: member.role || 'member',
      joinedAt: member.joined_at || null,
      name: member.user_id === user.id ? 'Você' : 'Jogador',
      avatar: '',
      achievementTags: [],
    }));
  }

  return (groups || []).map(group => ({
    ...group,
    isOwner: group.owner_id === user.id,
    members: members
      .filter(member => (member.groupId || member.group_id) === group.id)
      .map(member => ({
        ...member,
        groupId: member.groupId || member.group_id,
        userId: member.userId || member.user_id,
        joinedAt: member.joinedAt || member.joined_at || null,
      })),
  }));
}

export async function createGroup(name) {
  const client = requireClient();
  const { data: { user }, error: userError } = await client.auth.getUser();
  if (userError) throw userError;
  if (!user) throw new Error('not_authenticated');

  const cleanName = String(name || '').trim();
  if (!cleanName) throw new Error('group_name_required');
  const { data: group, error } = await client
    .from('groups')
    .insert({ owner_id: user.id, name: cleanName })
    .select('*')
    .single();
  if (error) throw error;
  return group;
}

export async function joinGroupByCode(code) {
  const client = requireClient();
  const clean = String(code || '').trim().toUpperCase();
  const { data, error } = await client.rpc('pjlite_join_group_by_code', { p_code: clean });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : data;
}

export async function rotateGroupCode(groupId) {
  const client = requireClient();
  const { data, error } = await client.rpc('pjlite_rotate_group_code', { p_group_id: groupId });
  if (error) throw error;
  return data;
}

export async function deleteGroup(groupId) {
  const client = requireClient();
  const { error } = await client.from('groups').delete().eq('id', groupId);
  if (error) throw error;
}

export async function shareSheetToEmail(localId, email) {
  const client = requireClient();
  const { data, error } = await client.rpc('pjlite_share_sheet_to_email', {
    p_local_id: String(localId),
    p_recipient_email: String(email || '').trim().toLowerCase(),
  });
  if (error) throw error;
  return data;
}

export async function shareSheetToGroup(localId, groupId) {
  const client = requireClient();
  const { data, error } = await client.rpc('pjlite_share_sheet_to_group', {
    p_local_id: String(localId),
    p_group_id: groupId,
  });
  if (error) throw error;
  return Number(data || 0);
}

export async function listInbox() {
  const client = requireClient();
  const { data, error } = await client
    .from('sheet_shares')
    .select('id,sender_id,group_id,source_local_id,sheet_type,system,name,payload,status,sent_at,acted_at')
    .order('sent_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function markShareImported(shareId) {
  const client = requireClient();
  const { error } = await client
    .from('sheet_shares')
    .update({ status: 'imported', acted_at: new Date().toISOString() })
    .eq('id', shareId);
  if (error) throw error;
}

export async function dismissShare(shareId) {
  const client = requireClient();
  const { error } = await client
    .from('sheet_shares')
    .update({ status: 'dismissed', acted_at: new Date().toISOString() })
    .eq('id', shareId);
  if (error) throw error;
}


export async function getAdminDashboard() {
  const client = requireClient();
  const { data: { session }, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw sessionError;
  if (!session?.access_token) throw new Error('not_authenticated');

  const { data, error } = await client.functions.invoke('pjlite-admin', {
    body: { action: 'dashboard' },
    headers: { Authorization: 'Bearer ' + session.access_token },
  });
  if (error) throw error;
  if (data?.error) throw new Error(String(data.error));
  return data;
}

// Edit only display data belonging to the authenticated account.
export async function updatePlayerProfile({displayName,avatarUrl}){
 const client=requireClient();const {data:{user},error:authError}=await client.auth.getUser();if(authError)throw authError;if(!user)throw Error('Entre na Conta Lite.');
 const name=String(displayName||'').trim();if(!name||name.length>60)throw Error('Escolha um apelido entre 1 e 60 caracteres.');
 const avatar=String(avatarUrl||'').trim();if(avatar&&(!/^https:\/\/[^\s]+$/i.test(avatar)||avatar.length>2048))throw Error('Use uma imagem HTTPS válida.');
 const {data,error}=await client.from('profiles').update({display_name:name,avatar_url:avatar,updated_at:new Date().toISOString()}).eq('id',user.id).select('id,display_name,avatar_url').maybeSingle();if(error)throw error;if(!data)throw Error('Perfil ainda indisponível. Entre novamente.');return data;
}
