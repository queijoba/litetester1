import {supabase} from './supabaseCloud.js';
export const FORUM_CATEGORIES=['Mesas e campanhas','Fichas e personagens','Ideias e aventuras','Dúvidas e regras','Feedback'];
export const FORUM_SYSTEMS=['Geral','D&D 5.5e','Dragonbane','Ordem Paranormal','Skyfall','Fábula Última','O Som das Seis','3D&T Victory','Rota Zero','Outros'];
const checked=async q=>{const {data,error}=await q;if(error)throw error;return data};
const client=()=>{if(!supabase)throw new Error('Conta Lite indisponível.');return supabase};
export async function saveNickname(nickname){const name=String(nickname||'').trim();if(name.length<2||name.length>40)throw new Error('Use entre 2 e 40 caracteres.');const c=client();const {data:{user},error}=await c.auth.getUser();if(error||!user)throw new Error('Entre na Conta Lite.');const previous=await checked(c.from('pjlite_forum_profiles').select('user_id').eq('user_id',user.id).maybeSingle());if(previous)await checked(c.from('pjlite_forum_profiles').update({nickname:name}).eq('user_id',user.id));else await checked(c.from('pjlite_forum_profiles').insert({user_id:user.id,nickname:name}));window.dispatchEvent(new Event('pjlite:profile-changed'));return name;}
export async function forumNickname(id){if(!id)return '';const data=await checked(client().from('pjlite_forum_profiles').select('nickname').eq('user_id',id).maybeSingle());return data?.nickname||'';}
export const listTopics=()=>checked(client().from('pjlite_forum_topics').select('*,author:pjlite_forum_profiles(nickname)').order('created_at',{ascending:false}).limit(100));
export const getTopic=id=>checked(client().from('pjlite_forum_topics').select('*,author:pjlite_forum_profiles(nickname)').eq('id',id).maybeSingle());
export const listReplies=id=>checked(client().from('pjlite_forum_replies').select('*,author:pjlite_forum_profiles(nickname)').eq('topic_id',id).order('created_at').limit(200));
export const createTopic=async draft=>checked(client().from('pjlite_forum_topics').insert({category:draft.category,system:draft.system,title:draft.title.trim(),body:draft.body.trim()}).select('id').single());
export const addReply=(id,body)=>checked(client().from('pjlite_forum_replies').insert({topic_id:id,body:body.trim()}));
export const reportTopic=(id,reason)=>checked(client().from('pjlite_forum_reports').insert({topic_id:id,reason:reason.trim()}));
export async function removeForumItem(kind,id){const table=kind==='reply'?'pjlite_forum_replies':'pjlite_forum_topics';const rows=await checked(client().from(table).delete().eq('id',id).select('id'));if(!rows?.length)throw new Error('Sem permissão ou publicação não encontrada.');}
export const listReports=()=>checked(client().from('pjlite_forum_reports').select('id,topic_id,reason,status,created_at,topic:pjlite_forum_topics(title)').eq('status','pending').order('created_at').limit(100));
export async function resolveReport(id){const rows=await checked(client().from('pjlite_forum_reports').update({status:'resolved'}).eq('id',id).select('id'));if(!rows?.length)throw new Error('Sem permissão.');}
export async function communityStats(){const tables=['pjlite_forum_profiles','pjlite_forum_topics','pjlite_forum_replies'];const counts=await Promise.all(tables.map(async t=>{const {count,error}=await client().from(t).select('*',{head:true,count:'exact'});if(error)throw error;return count||0}));return {profiles:counts[0],topics:counts[1],replies:counts[2]};}

export const listCommunityProfiles=()=>checked(client().from('pjlite_forum_profiles').select('user_id,nickname').order('nickname').limit(1000));
