import {screen} from './navigation.js';
import {readInvite as parse} from '../src/cloud/campaignFlow.js';
export {campaignSections,selectedSection,allowedPage,createAtTable,joinedCampaigns,campaignPath} from '../src/cloud/campaignFlow.js';
export function campaignInvite(origin,code,id){
 const url=new URL(screen,origin);
 url.search='?perfil=jogador&lista=1';
 url.hash=new URLSearchParams({convite:code,mesa:id}).toString();
 return url.href;
}
export function readInvite(value,origin){
 const raw=String(value||'').trim();
 if(!/^https?:/i.test(raw))return parse(raw,origin);
 try{
  const u=new URL(raw);
  if(u.origin!==origin||u.pathname!==screen)return null;
  u.pathname='/campanhas';
  return parse(u.href,origin);
 }catch{return null}
}
