import {supabase} from './supabaseCloud.js';
const db=()=>{if(!supabase)throw Error('Conta Lite indisponível');return supabase};
const check=({data,error})=>{if(error)throw error;return data};
export async function createSheetLink(sheet){const payload=JSON.parse(JSON.stringify(sheet));delete payload.id;if(payload.meta){delete payload.meta.sharedFrom;delete payload.meta.campaignId;delete payload.meta.campanha}const row=check(await db().from('pjlite_sheet_public_links').insert({payload}).select('token,expires_at').single());return new URL('/?ficha='+row.token,location.origin).href}
export async function readSheetLink(token){if(!/^[0-9a-f-]{36}$/i.test(token))throw Error('Link inválido');const p=check(await db().rpc('pjlite_read_sheet_link',{p_token:token}));if(!p)throw Error('Ficha indisponível ou link expirado.');return p}
export async function listSheetLinks(){return check(await db().from('pjlite_sheet_public_links').select('token,created_at,expires_at').order('created_at',{ascending:false}).limit(50))||[]}
export async function revokeSheetLink(token){return check(await db().from('pjlite_sheet_public_links').delete().eq('token',token))}
