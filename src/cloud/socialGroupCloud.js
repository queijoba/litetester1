import {supabase} from './supabaseCloud.js';
const db=()=>{if(!supabase)throw Error('Nuvem indisponível');return supabase};
const ok=({data,error})=>{if(error)throw error;return data};
export const SOCIAL_FIELDS=[['instagram','Instagram'],['discord','Discord'],['reddit','Reddit'],['telegram','Telegram']];
export async function getSocialProfile(id){return ok(await db().from('pjlite_social_profiles').select('*').eq('user_id',id).maybeSingle())}
export async function saveSocialProfile(id,profile){const row={user_id:id,nickname:String(profile.nickname||'Jogador').trim().slice(0,60),avatar:String(profile.avatar||'').slice(0,2048),visible:!!profile.visible};for(const [key] of SOCIAL_FIELDS)row[key]=String(profile[key]||'').trim().slice(0,100);return ok(await db().from('pjlite_social_profiles').upsert(row).select().single())}
export async function listSocialProfiles(ids){if(!ids.length)return [];return ok(await db().from('pjlite_social_profiles').select('user_id,nickname,avatar,instagram,discord,reddit,telegram,visible').in('user_id',[...new Set(ids)].slice(0,100)))||[]}
export async function listGroupMessages(id){return (ok(await db().from('pjlite_group_messages').select('*').eq('group_id',id).order('created_at',{ascending:false}).order('id',{ascending:false}).limit(100))||[]).reverse()}
export async function sendGroupMessage(id,body){return ok(await db().from('pjlite_group_messages').insert({group_id:id,body:body.trim()}).select().single())}
export async function deleteGroupMessage(id,groupId){const rows=ok(await db().from('pjlite_group_messages').delete().eq('id',id).eq('group_id',groupId).select('id'));if(!rows?.length)throw Error('Sem permissão ou mensagem não encontrada.')}
