import * as React from 'react';
import {getMyCloudSheets} from './jornadasCloud.js';
import {getSocialProfile,saveSocialProfile,SOCIAL_FIELDS} from './socialGroupCloud.js';
import {saveForumProfile,getForumProfile} from './communityCloud.js';
import {updatePlayerProfile} from './supabaseCloud.js';
import {AchievementList} from './AchievementProfile.jsx';
import './player-profile.css';
const names={dnd5e:'D&D 5.5e',fabulaUltima:'Fábula Última',fabula:'Fábula Última',ordemParanormal:'Ordem Paranormal',dragonbane:'Dragonbane',skyfall:'Skyfall',somdas6:'O Som das Seis','3det':'3D&T Victory',rotaZero:'Rota Zero',cyberpunkRed:'Cyberpunk RED',morkBorg:'MÖRK BORG',pathfinder2e:'Pathfinder 2e',alpha3det:'3D&T Alpha'};
const systemLabel=s=>names[s]||s||'RPG';
const date=v=>{const d=new Date(v||'');return Number.isFinite(d.getTime())?d.toLocaleDateString('pt-BR'):''};
async function exportCard(account,stats,achievements,favorite){
 const canvas=document.createElement('canvas');canvas.width=960;canvas.height=560+Math.min(achievements.length,8)*38;const ctx=canvas.getContext('2d');ctx.fillStyle='#10221d';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#86aa90';ctx.lineWidth=3;ctx.strokeRect(20,20,920,canvas.height-40);
 ctx.fillStyle='#91b5a0';ctx.font='bold 23px monospace';ctx.fillText('PJ LITE  /  PERFIL DE JOGADOR',50,66);
 ctx.fillStyle='#385d49';ctx.fillRect(50,96,108,108);
 let hasAvatar=false;if(account.avatar&&/^https:\/\//i.test(account.avatar)){try{const img=new Image();img.crossOrigin='anonymous';img.referrerPolicy='no-referrer';img.src=account.avatar;await Promise.race([img.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('timeout')),2500))]);const side=Math.min(img.width,img.height);ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,50,96,108,108);hasAvatar=true}catch{}}
 if(!hasAvatar){ctx.fillStyle='#e2f1e7';ctx.font='bold 58px system-ui';ctx.fillText(String(account.name||'J').charAt(0).toUpperCase(),82,170)}
 ctx.fillStyle='#f3f8f3';ctx.font='bold 38px system-ui';ctx.fillText(String(account.name||'Jogador').slice(0,60),180,149,700);
 ctx.fillStyle='#a8c7b4';ctx.font='23px system-ui';ctx.fillText('Conta Lite · Perfil do jogador',180,185);
 const tiles=[['PERSONAGENS',stats.pc],['NPCs / AMEAÇAS',stats.npc],['GRUPOS',stats.groups],['CONQUISTAS',achievements.length]];
 tiles.forEach(([label,value],i)=>{const x=50+i*220;ctx.fillStyle='#294437';ctx.fillRect(x,238,204,105);ctx.fillStyle='#b8d5c3';ctx.font='bold 15px system-ui';ctx.fillText(label,x+12,264,185);ctx.fillStyle='#fff';ctx.font='bold 34px system-ui';ctx.fillText(String(value??'—'),x+12,310)});
 ctx.fillStyle='#d5e8db';ctx.font='bold 25px system-ui';ctx.fillText('Sistema favorito: '+(favorite||'Não definido'),50,390,860);
 ctx.fillStyle='#91b5a0';ctx.font='bold 18px monospace';ctx.fillText('CONQUISTAS DESBLOQUEADAS',50,440);
 achievements.slice(0,8).forEach((t,i)=>{ctx.fillStyle='#ebd293';ctx.font='21px system-ui';ctx.fillText('◆ '+String(t.name||t.label||'Conquista'),50,480+i*38,650);ctx.fillStyle='#a8c7b4';ctx.font='17px system-ui';ctx.fillText(date(t.unlocked_at),750,480+i*38)});
 if(achievements.length>8){ctx.fillStyle='#a8c7b4';ctx.fillText('+'+(achievements.length-8)+' conquistas',50,canvas.height-48)}
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Não foi possível exportar a imagem.');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pjlite-perfil.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function PlayerProfile({account,achievements,groups,onProfileChange}){
 const [sheets,setSheets]=React.useState(null),[error,setError]=React.useState(''),[busy,setBusy]=React.useState(false),[edit,setEdit]=React.useState(false),[name,setName]=React.useState(account.name),[avatar,setAvatar]=React.useState(account.avatar||'');
 const [social,setSocial]=React.useState({visible:false});
 React.useEffect(()=>{let live=true;getSocialProfile(account.id).then(p=>{if(live&&p)setSocial(p)}).catch(()=>{});return()=>{live=false}},[account.id]);
 const favoriteKey='pjlite:favorite-system:'+account.id;
 const [favorite,setFavorite]=React.useState(()=>{try{return localStorage.getItem(favoriteKey)||''}catch{return ''}});
 const refresh=React.useCallback(()=>getMyCloudSheets(),[account.id]);
 React.useEffect(()=>{let active=true;refresh().then(rows=>{if(active)setSheets(rows)}).catch(()=>{if(active)setError('Não foi possível consultar as fichas da conta.')});return()=>{active=false}},[refresh]);
 React.useEffect(()=>{setName(account.name);setAvatar(account.avatar||'')},[account.name,account.avatar]);
 const counts={};for(const sheet of sheets||[]){if(sheet.sheet_type==='pc')counts[sheet.system]=(counts[sheet.system]||0)+1}
 const sorted=Object.entries(counts).sort((a,b)=>b[1]-a[1]),stats={pc:sheets?sheets.filter(s=>s.sheet_type==='pc').length:null,npc:sheets?sheets.filter(s=>s.sheet_type!=='pc').length:null,groups:groups.length};
 const activeFavorite=['morkBorg','pathfinder2e','alpha3det'].includes(favorite)?'':favorite==='fabulaUltima'?'fabula':favorite;
 const activeSorted=sorted.filter(([id])=>!['morkBorg','pathfinder2e','alpha3det'].includes(id));
 const resolved=activeFavorite?systemLabel(activeFavorite):activeSorted.length?systemLabel(activeSorted[0][0]):'';
 const save=async()=>{setBusy(true);setError('');try{const p=await updatePlayerProfile({displayName:name,avatarUrl:avatar});onProfileChange(p);await saveSocialProfile(account.id,{...social,nickname:name,avatar});const fp=await getForumProfile(account.id);if(fp)await saveForumProfile(account.id,name.trim().slice(0,40));setEdit(false)}catch(e){setError(e.message||'Não foi possível salvar o perfil.')}finally{setBusy(false)}};
 return <section className="pjlite-cloud-settings__group pp-profile"><header><div className="pp-avatar">{account.avatar?<img src={account.avatar} alt="" referrerPolicy="no-referrer"/>:String(account.name||'J').charAt(0).toUpperCase()}</div><div><small>PJ LITE • PERFIL DE JOGADOR</small><h3>{account.name}</h3><p>{resolved||'Escolha seu sistema favorito'}</p></div><button type="button" onClick={()=>setEdit(v=>!v)}>{edit?'Cancelar':'Editar perfil'}</button></header>
 {edit&&<div className="pp-editor"><label>Apelido<input maxLength={60} value={name} onChange={e=>setName(e.target.value)}/></label><label>Foto de perfil (URL HTTPS)<input value={avatar} maxLength={2048} onChange={e=>setAvatar(e.target.value)}/></label>{SOCIAL_FIELDS.map(([k,label])=><label key={k}>{label}<input maxLength={100} value={social[k]||''} onChange={e=>setSocial(v=>({...v,[k]:e.target.value}))} placeholder="Seu usuário / apelido"/></label>)}<label><input type="checkbox" checked={!!social.visible} onChange={e=>setSocial(v=>({...v,visible:e.target.checked}))}/> Compartilhar perfil social com outras contas Lite</label><small>As redes sociais só ficam visíveis quando você autorizar.</small><button type="button" disabled={busy||name.trim().length<2} onClick={save}>Salvar perfil</button></div>}
 <div className="pp-stats">{[['Personagens',stats.pc],['NPCs / Ameaças',stats.npc],['Grupos',stats.groups],['Conquistas',achievements.length]].map(([k,v])=><div key={k}><strong>{v??'—'}</strong><small>{k}</small></div>)}</div>
 <label className="pp-favorite">Sistema favorito <select value={activeFavorite} onChange={e=>{setFavorite(e.target.value);try{localStorage.setItem(favoriteKey,e.target.value)}catch{}}}><option value="">Automático · mais fichas</option>{Object.entries(names).filter(([id])=>!['fabulaUltima','morkBorg','pathfinder2e','alpha3det'].includes(id)).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></label><small>Preferência de sistema salva neste dispositivo.</small>
 {sorted.length>0&&<div className="pp-systems">{sorted.map(([id,count])=><span key={id}>{systemLabel(id)} · {count}</span>)}</div>}
 {!edit&&SOCIAL_FIELDS.some(([k])=>social[k])&&<div className="pp-systems">{SOCIAL_FIELDS.map(([k,label])=>social[k]?<span key={k}>{label}: {social[k]}</span>:null)}</div>}
 <AchievementList account={account} achievements={achievements}/>
 {error&&<p role="alert">{error}</p>}
 <button type="button" className="pp-export" disabled={busy} onClick={async()=>{setBusy(true);setError('');try{await exportCard(account,stats,achievements,resolved)}catch(e){setError(e.message||'Falha ao exportar')}finally{setBusy(false)}}}>↓ Baixar card de perfil (PNG)</button>
 <small>O card não inclui e-mail nem informações privadas da conta.</small>
 </section>
}
