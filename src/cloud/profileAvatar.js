import {supabase} from './supabaseCloud.js';
import {compressSheetImage} from './sheetVisual.js';
export const AVATAR_BUCKET='pjlite-avatars';
export function ownAvatarPath(url,publicBase,userId){
 try{const u=new URL(url),base=new URL(publicBase);if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return '';const path=u.pathname.slice(base.pathname.length);return path.startsWith(userId+'/')&&/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.(webp|png|jpg)$/i.test(path)?path:''}catch{return ''}
}
export async function prepareProfileAvatar(file){return compressSheetImage(file)}
async function avatarClient(){if(!supabase)throw Error('Entre na Conta Lite.');const {data:{user},error}=await supabase.auth.getUser();if(error||!user)throw Error('Entre novamente na Conta Lite.');return {user,bucket:supabase.storage.from(AVATAR_BUCKET)}}
export async function uploadProfileAvatar(image){
 const {user,bucket}=await avatarClient();
 if(!/^data:image\/(webp|png|jpeg);base64,[a-z0-9+/=]+$/i.test(image)||image.length>120000)throw Error('Imagem de perfil inválida.');
 const blob=await (await fetch(image)).blob();const ext=({'image/webp':'webp','image/png':'png','image/jpeg':'jpg'})[blob.type];if(!ext)throw Error('Formato de foto inválido.');
 const path=user.id+'/'+crypto.randomUUID()+'.'+ext;
 const {error}=await bucket.upload(path,blob,{contentType:blob.type,cacheControl:'3600',upsert:false});if(error)throw error;
 return bucket.getPublicUrl(path).data.publicUrl;
}
export async function removeProfileAvatar(url){
 if(!url)return;const {user,bucket}=await avatarClient();const base=bucket.getPublicUrl('').data.publicUrl;const path=ownAvatarPath(url,base.endsWith('/')?base:base+'/',user.id);if(!path)return;const {error}=await bucket.remove([path]);if(error)throw error;
}
