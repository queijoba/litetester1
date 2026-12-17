import {supabase} from './supabaseCloud.js';
const db=()=>{if(!supabase)throw Error('Nuvem indisponível');return supabase};
const result=({data,error})=>{if(error)throw error;return data};
export const FORUM_CATEGORIES=['Momentos de mesa','Divulgação de mesas','Procurando grupo','Mesas e campanhas','Fichas e personagens','Ideias e aventuras','Dúvidas e regras','Materiais e recursos','Feedback'];
export async function listForumTopics(){return result(await db().from('pjlite_forum_topics').select('id,author_id,category,system,title,body,created_at,table_status,schedule,slots,image_data,pjlite_forum_profiles(nickname)').order('created_at',{ascending:false}).limit(100))||[]}
export async function listForumReplies(id){return result(await db().from('pjlite_forum_replies').select('id,author_id,body,created_at,pjlite_forum_profiles(nickname)').eq('topic_id',id).order('created_at').limit(150))||[]}
export async function getForumProfile(id){return result(await db().from('pjlite_forum_profiles').select('nickname').eq('user_id',id).maybeSingle())}
export async function saveForumProfile(id,nickname){const prior=await getForumProfile(id);return result(await (prior?db().from('pjlite_forum_profiles').update({nickname:nickname.trim()}).eq('user_id',id):db().from('pjlite_forum_profiles').insert({user_id:id,nickname:nickname.trim()})).select('nickname').single())}
export async function publishForumTopic(form){return result(await db().from('pjlite_forum_topics').insert({title:form.title.trim(),body:form.body.trim(),category:form.category,system:form.system.trim()||'Geral',table_status:form.table_status||'',schedule:form.schedule||'',slots:form.slots||'',image_data:form.image_data||''}).select('id').single())}
export async function replyForumTopic(id,body){return result(await db().from('pjlite_forum_replies').insert({topic_id:id,body:body.trim()}).select('id').single())}
export async function removeForumTopic(id){const rows=result(await db().from('pjlite_forum_topics').delete().eq('id',id).select('id'));if(!rows?.length)throw Error('Sem permissão ou tópico inexistente.')}
export async function removeForumReply(id){const rows=result(await db().from('pjlite_forum_replies').delete().eq('id',id).select('id'));if(!rows?.length)throw Error('Sem permissão ou resposta inexistente.')}
export async function reportForumTopic(id,reason){return result(await db().from('pjlite_forum_reports').insert({topic_id:id,reason:reason.trim()}))}
export async function listForumReports(){return result(await db().from('pjlite_forum_reports').select('id,topic_id,reason,status,created_at').order('created_at',{ascending:false}).limit(100))||[]}
export async function resolveForumReport(id){const rows=result(await db().from('pjlite_forum_reports').update({status:'resolved'}).eq('id',id).select('id'));if(!rows?.length)throw Error('Sem permissão ou denúncia inexistente.')}
export async function getCommunityStats(){return result(await db().rpc('pjlite_admin_community_stats'))}

export async function listCommunityProfiles(search='',offset=0){return result(await db().rpc('pjlite_community_directory',{p_search:search,p_offset:offset}))||[]}
export async function getDirectoryPreference(id){return !!result(await db().from('profiles').select('community_visible').eq('id',id).single()).community_visible}
export async function setDirectoryPreference(id,visible){return result(await db().from('profiles').update({community_visible:!!visible}).eq('id',id).select('community_visible').single())}
export async function listRecommendations(ids){if(!ids.length)return [];return result(await db().from('pjlite_forum_recommendations').select('topic_id,user_id').in('topic_id',ids).limit(1000))||[]}
export async function toggleRecommendation(id,uid,active){return result(await (active?db().from('pjlite_forum_recommendations').delete().eq('topic_id',id).eq('user_id',uid):db().from('pjlite_forum_recommendations').insert({topic_id:id})))}
export async function updateTableStatus(id,status){const rows=result(await db().from('pjlite_forum_topics').update({table_status:status}).eq('id',id).select('id'));if(!rows?.length)throw Error('Sem permissão para atualizar a mesa.')}

export async function getCommunityProfile(id){return result(await db().rpc('pjlite_community_profile_card',{p_user_id:id}))}
export async function saveFavoriteSystem(id,system){return result(await db().from('profiles').update({favorite_system:String(system||'').slice(0,70)}).eq('id',id).select('favorite_system').single())}

export async function getForumTopic(id){if(!/^[0-9a-f-]{36}$/i.test(id))return null;return result(await db().from('pjlite_forum_topics').select('id,author_id,category,system,title,body,created_at,table_status,schedule,slots,image_data,pjlite_forum_profiles(nickname)').eq('id',id).maybeSingle())}
export async function listForumNotifications(){return result(await db().from('pjlite_forum_notifications').select('id,actor_id,topic_id,kind,created_at,read_at,pjlite_forum_topics(title)').order('created_at',{ascending:false}).limit(80))||[]}
export async function unreadForumNotifications(){const {count,error}=await db().from('pjlite_forum_notifications').select('id',{count:'exact',head:true}).is('read_at',null);if(error)throw error;return count||0}
export async function markForumNotification(id){return result(await db().from('pjlite_forum_notifications').update({read_at:new Date().toISOString()}).eq('id',id).is('read_at',null))}
export async function markAllForumNotifications(){return result(await db().from('pjlite_forum_notifications').update({read_at:new Date().toISOString()}).is('read_at',null))}
