import {supabase} from './supabaseCloud.js';
import {sheetVisual} from './sheetVisual.js';
import {createShareThumbnail} from './shareThumbnail.js';
import {shareSnapshot,validShareToken,shareUrl} from './shareSnapshot.js';
const db=()=>{if(!supabase)throw Error('Conta Lite indisponível');return supabase};
const check=({data,error})=>{if(error)throw error;return data};
export async function createSheetLink(sheet){const client=db();const {data:{user},error}=await client.auth.getUser();if(error||!user)throw Error('Entre na Conta Lite para criar um link.');let payload=shareSnapshot(sheet);const visual=sheetVisual(payload);const jpeg=await createShareThumbnail(visual.portrait||visual.token,'ficha');if(jpeg){const enriched={...payload,publicPreviewImage:jpeg};if(new TextEncoder().encode(JSON.stringify(enriched)).length<=1800000)payload=enriched;}const row=check(await client.from('pjlite_sheet_public_links').insert({payload}).select('token,expires_at').single());return shareUrl(row.token,location.origin)}
export async function readSheetLink(token){if(!validShareToken(token))throw Error('Link inválido');const p=check(await db().rpc('pjlite_read_sheet_link',{p_token:token}));if(!p)throw Error('Ficha indisponível, revogada ou link expirado.');return shareSnapshot(p)}
export async function listSheetLinks(){return check(await db().from('pjlite_sheet_public_links').select('token,created_at,expires_at').order('created_at',{ascending:false}).limit(50))||[]}
export async function revokeSheetLink(token){const rows=check(await db().from('pjlite_sheet_public_links').delete().eq('token',token).select('token'));if(!rows?.length)throw Error('Link não encontrado.')}
