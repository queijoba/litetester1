import * as React from 'react';
import {journeyTab,JOURNEY_PATHS,navigateLite} from '../appRoutes.js';
import JornadasPanel from './JornadasPanel.jsx';

import GroupRoom from './GroupRoom.jsx';
import CommunityPanel from './CommunityPanel.jsx';

import {getSession,onAuthStateChange,getMyAchievements,getProfile,listGroups,createGroup,joinGroupByCode,rotateGroupCode,signInWithGoogle,signInWithOtp,signOut} from './supabaseCloud.js';
import {setGroupMaster} from './jornadasCloud.js';
import './jornadas-hub.css';
import './jornadas-clean.css';
import './jornadas-cris.css';
import './account-achievements.css';
import {AchievementCorner,AchievementList} from './AchievementProfile.jsx';
import './jornadas-night.css';
import {pendingInvite,readInvite,rememberInvite} from './campaignFlow.js';
import './campaign-room.css';
import './campaign-theme-unified.css';


const BG_KEY='pjlite_jornadas_bg_v1';
const SHADE_KEY='pjlite_jornadas_shade_v1';
const THEME_KEY='dragonbane_theme_prefs'; // mesma preferência usada na Home
const HOME_THEME_OPTIONS=[
 ['default','Padrão'],['classic','Clássico DB'],
 ['dnd','Dungeons & Dragons'],['fabula','Fábula Última / Deltarune'],
 ['3det','3D&T Victory / Clássico'],['jojo4','3D&T / Morioh (JoJo 4)'],['jojo9','3D&T / The JOJOLands (JoJo 9)'],['ordem','Ordem Paranormal / Ordo Realitas'],['skyfall','Skyfall RPG'],
 ['som6','O Som das Seis'],['cyberpunk','Cyberpunk RED / Night City'],['dark','Modo Escuro'],
 ['custom','Personalizado']
];
const allowedHomeThemes=new Set([...HOME_THEME_OPTIONS.map(([value])=>value),'rotazero']);
const safeImage=value=>String(value||'').startsWith('data:image/')||(()=>{try{return new URL(value).protocol==='https:'}catch{return false}})();
const compressBackground=file=>new Promise((resolve,reject)=>{
 if(!file||!file.type.startsWith('image/')){reject(new Error('Selecione uma imagem.'));return}
 const object=URL.createObjectURL(file),img=new Image();
 img.onload=()=>{try{const canvas=document.createElement('canvas'),scale=Math.min(1,1440/img.width,960/img.height);canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
 const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);const url=canvas.toDataURL('image/jpeg',0.77);URL.revokeObjectURL(object);resolve(url)}
 catch(e){URL.revokeObjectURL(object);reject(e)}};
 img.onerror=()=>{URL.revokeObjectURL(object);reject(new Error('Não foi possível abrir a imagem.'))};img.src=object;
});

const TABS=['campaigns','groups','forum','account'];
const startTab=()=>{
 try{return journeyTab(window.location.pathname,window.location.search)||'campaigns'}catch{return 'campaigns'}
};
export default function JornadasHub({embedded=false,activeTab}={}){
 const [tab,setTab]=React.useState(()=>activeTab||startTab());
 React.useEffect(()=>{if(embedded&&activeTab)setTab(activeTab)},[embedded,activeTab]);
 React.useEffect(()=>{if(embedded)return;const back=()=>{const next=journeyTab(window.location.pathname,window.location.search);if(next)setTab(next);else window.location.reload()};window.addEventListener('popstate',back);return()=>window.removeEventListener('popstate',back)},[embedded]);
 const [session,setSession]=React.useState(null);
 const [profile,setProfile]=React.useState(null);
 const [groups,setGroups]=React.useState([]);
 const [groupRoom,setGroupRoom]=React.useState(()=>new URLSearchParams(location.search).get('grupo')||'');
 const [inviteUrl,setInviteUrl]=React.useState(pendingInvite);
 const clearInvite=()=>{rememberInvite('');setInviteUrl('')};
 React.useEffect(()=>{
  const capture=()=>{
   const url=window.location.href;
   if(window.location.pathname==='/grupos'){const code=new URLSearchParams(window.location.hash.slice(1)).get('convite');if(code&&readInvite(code,window.location.origin)){try{sessionStorage.setItem('pjlite:group-invite',code)}catch{}setInvite(code);window.history.replaceState(window.history.state,'',window.location.pathname+window.location.search)}return}if(!readInvite(url,window.location.origin))return;
   rememberInvite(url);setInviteUrl(url);
   window.history.replaceState(window.history.state,'',window.location.pathname+window.location.search);
  };
  capture();window.addEventListener('hashchange',capture);
  return ()=>window.removeEventListener('hashchange',capture);
 },[]);
 const [groupsFor,setGroupsFor]=React.useState('');
 const [checking,setChecking]=React.useState(true);
 const [loading,setLoading]=React.useState(false);
 const [error,setError]=React.useState('');
 const [notice,setNotice]=React.useState('');
 const [email,setEmail]=React.useState('');
 const [newGroup,setNewGroup]=React.useState('');
 const [invite,setInvite]=React.useState(()=>{try{return new URLSearchParams(location.hash.slice(1)).get('convite')||sessionStorage.getItem('pjlite:group-invite')||''}catch{return ''}});
 const [showBg,setShowBg]=React.useState(false);
 const [theme,setTheme]=React.useState(()=>{try{const saved=localStorage.getItem(THEME_KEY)||'default';return allowedHomeThemes.has(saved)?saved:'default'}catch{return 'default'}});
 const [achievements,setAchievements]=React.useState([]);
 const [achievementsOn,setAchievementsOn]=React.useState(true);
 const setJornadasTheme=next=>{
  if(!allowedHomeThemes.has(next))return;
  setTheme(next);
  try{localStorage.setItem(THEME_KEY,next)}catch{}
  window.dispatchEvent(new CustomEvent('pjlite:theme-changed',{detail:{theme:next}}));
 };
 // A Home e a aba Campanhas compartilham a MESMA chave de tema.
 // Recarrega quando outra aba altera a opção ou a aba volta ao primeiro plano.
 React.useEffect(()=>{
  const sync=()=>{
   try{const next=localStorage.getItem(THEME_KEY)||'default';if(allowedHomeThemes.has(next))setTheme(next)}catch{}
  };
  const onStorage=event=>{if(!event.key||event.key===THEME_KEY||event.key==='dragonbane_custom_bg')sync()};
  window.addEventListener('storage',onStorage);
  window.addEventListener('focus',sync);
  window.addEventListener('pjlite:theme-changed',sync);
  return()=>{window.removeEventListener('storage',onStorage);window.removeEventListener('focus',sync);window.removeEventListener('pjlite:theme-changed',sync)};
 },[]);
 const rotaZeroThemeUnlocked=()=>{try{return localStorage.getItem('pjlite_rz_theme_unlocked_v1')==='1'}catch{return false}};
 const toggleAchievements=enabled=>{setAchievementsOn(enabled);try{if(account?.id)localStorage.setItem('pjlite_achievements_on_v1_'+account.id,enabled?'1':'0')}catch{}window.dispatchEvent(new CustomEvent('pjlite:achievements-visibility',{detail:{enabled}}));};
 const [background,setBackground]=React.useState(()=>{try{return localStorage.getItem(BG_KEY)||''}catch{return ''}});
 const [bgInput,setBgInput]=React.useState('');
 const [shade,setShade]=React.useState(()=>{try{return Number(localStorage.getItem(SHADE_KEY)||'0.22')}catch{return .22}});
 const homeBackground=(()=>{try{return localStorage.getItem('dragonbane_custom_bg')||''}catch{return ''}})();
 const effectiveBackground=theme==='custom'?(homeBackground||background):background;
 const customAccent=(()=>{try{const raw=localStorage.getItem('pjlite_custom_accent_color')||'#416779';return /^#[0-9a-fA-F]{6}$/.test(raw)?raw:'#416779'}catch{return '#416779'}})();
 const backgroundStyle=effectiveBackground&&safeImage(effectiveBackground)
  ?{backgroundImage:'linear-gradient(rgba(23,38,29,'+shade+'),rgba(23,38,29,'+shade+')),url("'+effectiveBackground.replace(/"/g,'%22')+'")',
    backgroundPosition:'center',backgroundSize:'cover',backgroundAttachment:'fixed'}:{};
 const saveBackground=v=>{try{localStorage.setItem(BG_KEY,v);setBackground(v);setError('')}catch{setError('Imagem grande demais para salvar neste navegador. Tente outra imagem ou use um link HTTPS.')}};
 const setHomeBackground=()=>{try{const v=localStorage.getItem('dragonbane_custom_bg')||'';if(!v){setNotice('Nenhum fundo personalizado salvo na Home.');return}saveBackground(v)}catch{setError('Não foi possível carregar o fundo da Home.')}};
 const uploadBg=async e=>{const file=e.target.files?.[0];if(!file)return;try{const compressed=await compressBackground(file);saveBackground(compressed)}catch(ex){setError(ex.message||'Falha ao enviar o fundo.')}};
 const applyBg=()=>{const next=bgInput.trim();if(!safeImage(next)){setError('Use um link HTTPS válido para a imagem.');return}saveBackground(next);setShowBg(false)};
 
 const account=session?.user?{
  id:session.user.id,email:session.user.email||'',
  name:profile?.display_name||session.user.user_metadata?.full_name||session.user.user_metadata?.name||session.user.email?.split('@')[0]||'Jogador',
  avatar:profile?.avatar_url??session.user.user_metadata?.avatar_url??session.user.user_metadata?.picture??''
 }:null;
 React.useEffect(()=>{
   if(!account?.id){setAchievements([]);return}
   let active=true;setAchievements([]);
   const storageKey='pjlite_achievements_on_v1_'+account.id;
   const read=()=>{try{if(active)setAchievementsOn(localStorage.getItem(storageKey)!=='0')}catch{if(active)setAchievementsOn(true)}};
   read();
   getMyAchievements().then(rows=>{if(active)setAchievements(rows||[])}).catch(()=>{if(active)setAchievements([])});
   const changed=event=>{if(!event?.key||event.key===storageKey)read()};
   window.addEventListener('storage',changed);
   window.addEventListener('pjlite:achievements-visibility',read);
   return()=>{active=false;window.removeEventListener('storage',changed);window.removeEventListener('pjlite:achievements-visibility',read)};
 },[account?.id]);
 const navigate=React.useCallback(next=>{
  setTab(next);setError('');setNotice('');
  try{navigateLite(JOURNEY_PATHS[next]||'/campanhas')}catch{}
  window.scrollTo?.({top:0,behavior:'smooth'});
 },[]);
 React.useEffect(()=>{
  if(embedded)return;
  document.body.classList.add('jornadas-standalone');
  document.title='Jornadas — PJ Lite 1.5.5v Alpha';
  return()=>{document.body.classList.remove('jornadas-standalone');document.title='PJ Lite'};
 },[embedded]);
 React.useEffect(()=>{
  let live=true;
  getSession().then(s=>{if(live)setSession(s)}).catch(e=>{if(live)setError(e?.message||'Falha na sessão')}).finally(()=>{if(live)setChecking(false)});
  const dispose=onAuthStateChange(s=>{if(live){setSession(s);setChecking(false)}});
  return()=>{live=false;dispose?.()};
 },[]);
 const activeAccount=React.useRef(account?.id);
 activeAccount.current=account?.id;
 const refresh=React.useCallback(async()=>{
  if(!session?.user)return;
  const result=await Promise.allSettled([getProfile(),listGroups()]);
  if(activeAccount.current!==session.user.id)return;
  if(result[0].status==='fulfilled')setProfile(result[0].value);
  if(result[1].status==='fulfilled'){
   const rows=result[1].value||[];
   setGroups(rows);setGroupsFor(session.user.id);
   return rows;
  }
  setError(result[1].reason?.message||'Não foi possível carregar os grupos.');
 },[session?.user?.id]);
 React.useEffect(()=>{if(session?.user)refresh();else{setProfile(null);setGroups([]);setGroupsFor('')}},[refresh,session?.user?.id]);
 React.useEffect(()=>{if(!session?.user)return;const update=()=>{if(!document.hidden)refresh()};window.addEventListener('pjlite:profile-changed',update);window.addEventListener('focus',update);const timer=setInterval(update,30000);return()=>{window.removeEventListener('pjlite:profile-changed',update);window.removeEventListener('focus',update);clearInterval(timer)}},[refresh,session?.user?.id]);
 const run=async(action,success)=>{
  if(loading)return;
  setLoading(true);setError('');setNotice('');
  try{await action();if(success)setNotice(success)}
  catch(e){setError(e?.message||'Não foi possível concluir esta ação.')}
  finally{setLoading(false)}
 };
 const loginMail=e=>{e.preventDefault();if(!email.trim().includes('@')){setError('Informe um e-mail válido.');return}
  run(async()=>{await signInWithOtp(email.trim().toLowerCase())},'Enviamos um link de acesso para seu e-mail. Abra-o neste dispositivo.')};
 const loginGoogle=()=>run(async()=>{await signInWithGoogle()});
 const logout=()=>run(async()=>{await signOut();setSession(null);navigate('account')},'Você saiu da Conta Lite.');
 const register=e=>{e.preventDefault();if(!newGroup.trim())return;
  run(async()=>{
   const group=await createGroup(newGroup.trim());
   await setGroupMaster(group.id,true);
   setNewGroup('');await refresh();setGroupRoom(group.id);navigate('groups');
  },'Seu grupo de mestre está pronto. Crie a primeira campanha abaixo.')};
 const join=e=>{e.preventDefault();if(!invite.trim())return;
  run(async()=>{
   const parsed=readInvite(invite,window.location.origin);
   if(!parsed)throw new Error('Use o código ou um link de convite deste PJLite.');
   if(parsed.id){setInviteUrl(invite.trim());setInvite('');navigate('campaigns');return}const joined=await joinGroupByCode(parsed.code);const next=await refresh();const found=next?.find(g=>g.id===(typeof joined==='string'?joined:joined?.group_id||joined?.id)||g.invite_code===parsed.code);setInvite('');try{sessionStorage.removeItem('pjlite:group-invite')}catch{}if(found){setGroupRoom(found.id);setTab('groups');window.history.replaceState(window.history.state,'','/grupos');navigateLite('/grupos?grupo='+encodeURIComponent(found.id),{replace:true});setNotice('Você entrou no grupo.');}else{navigate('groups');setNotice('Convite aceito. Abra o grupo na lista.');}
  })};
 const rotate=group=>run(async()=>{await rotateGroupCode(group.id);await refresh()},'Novo código de convite criado.');
 const activeContent=tab==='campaigns'?'Minhas campanhas':tab==='groups'?'Grupos e convites':tab==='forum'?'Fórum':'Conta Lite';
 return <main className={'jornadas-site jornadas-clean '+(theme==='dark'||theme==='cyberpunk'||['fabula','jojo4','jojo9','ordem','3det'].includes(theme)||(theme==='custom'&&document.body.dataset.customTone==='dark')?'jornadas-night':'jornadas-classic')+' jornadas-home-theme-'+theme+(embedded?' jornadas-embedded':'')} style={{...backgroundStyle,'--j-custom-accent':customAccent}}>
  {!embedded&&<header className="jornadas-site__topbar">
   <a className="jornadas-site__brand" href="/" title="Voltar para o PJLite"><span className="jornadas-site__brandmark">◆</span><span><strong>PJ LITE</strong><small>CAMPANHAS</small></span></a>
   <nav aria-label="Atalhos principais">
    <a className="jornadas-site__home-link" href="/">Início</a><button type="button" className={tab==='campaigns'?'is-active':''} onClick={()=>navigate('campaigns')}>Campanhas</button>
    <label className="jornadas-theme-picker">◐ <span>Tema</span>
      <select aria-label="Tema de Campanhas — igual à Home" value={theme}
        onChange={event=>setJornadasTheme(event.target.value)}>
        {HOME_THEME_OPTIONS.map(([value,label])=><option value={value} key={value}>{label}</option>)}
        {rotaZeroThemeUnlocked()&&<option value="rotazero">Rota Zero</option>}
      </select>
    </label>
    <button type="button" onClick={()=>setShowBg(v=>!v)} aria-expanded={showBg}>🖼 Fundo</button>
    <button type="button" className={tab==='account'?'is-active':''} onClick={()=>navigate('account')}>☁ Conta Lite</button>
    <button type="button" className={tab==='groups'?'is-active':''} onClick={()=>navigate('groups')}>♟ Grupos</button>
    {account&&<a className="lite-account-pill" href="/conta">{account.avatar?<img src={account.avatar} alt=""/>:<b>{account.name.charAt(0).toUpperCase()}</b>}<span>{account.name}<small>Conectado</small></span></a>}
   </nav>
  </header>}
  <div className="jornadas-site__layout jornadas-single-nav">

   <div className="jornadas-site__content">
    {tab!=='forum'&&<div className="jornadas-clean__pagehead">
     <div><span className="jornadas-site__eyebrow">PJ LITE · 1.5.5v ALPHA</span><h1>{activeContent}</h1>
      <p>{tab==='campaigns'?'Abra uma mesa ou entre com um convite.':tab==='groups'?'Crie um grupo como mestre ou entre em um grupo usando o convite recebido.':tab==='forum'?'Conheça jogadores, compartilhe sessões e descubra mesas.':'Seu perfil, conexão e atalhos de organização.'}</p>
     </div>
     <a href="/" className="jornadas-clean__back">← Voltar à Home</a>
    </div>}
    {showBg&&<section className="jornadas-background-options" aria-label="Personalizar fundo de Jornadas">
      <div><h2>🖼 Personalizar plano de fundo</h2><p>Mantenha o tema PJLite e altere somente a imagem de fundo, como na Home.</p></div>
      <div className="jornadas-background-options__row"><label>Imagem por URL HTTPS<input type="url" value={bgInput} onChange={e=>setBgInput(e.target.value)} placeholder="https://.../fundo.jpg"/></label><button type="button" onClick={applyBg}>Aplicar URL</button></div>
      <div className="jornadas-background-options__row"><label>Ou carregar uma imagem do dispositivo<input type="file" accept="image/*" onChange={uploadBg}/></label><button type="button" onClick={setHomeBackground}>Usar fundo da Home</button></div>
      <label>Escurecimento do fundo ({Math.round(shade*100)}%)<input type="range" min="0" max="0.65" step="0.05" value={shade} onChange={e=>{const v=Number(e.target.value);setShade(v);try{localStorage.setItem(SHADE_KEY,String(v))}catch{}}}/></label>
      <div className="jornadas-background-options__row"><button type="button" onClick={()=>{saveBackground('');setBgInput('')}}>Restaurar fundo padrão</button><button type="button" onClick={()=>setShowBg(false)}>Fechar</button></div>
     </section>}
    {error&&<div role="alert" className="jornadas-clean__alert">{error}<button onClick={()=>setError('')} aria-label="Fechar aviso">×</button></div>}
    {notice&&<div role="status" className="jornadas-clean__notice">{notice}<button onClick={()=>setNotice('')} aria-label="Fechar aviso">×</button></div>}
    {checking?<div className="jornadas-clean__box">Verificando sua Conta Lite…</div>:!account?
     <section className="jornadas-clean__auth">
      {inviteUrl&&<p role="status">Você recebeu um convite de campanha. Entre na Conta Lite e confirme sua entrada no grupo.</p>}
      <div className="jornadas-clean__auth-description"><span>☁</span><h2>Entre na sua Conta Lite</h2><p>Entre com a Conta Lite para acessar suas mesas reais. Se estiver no Tester, faça login neste endereço: a sessão de outro site não é compartilhada.</p></div>
      <div className="jornadas-local-demo"><strong>Prefere experimentar primeiro?</strong><a className="jornadas-clean__primary" href="/campanhas-demo.html?sistema=dnd5e&mesa=demo-dnd-taverna&secao=escudo">Testar Escudo D&amp;D sem login →</a><a href="/campanhas-demo.html?sistema=dnd5e&amp;mesa=demo-dnd-taverna&amp;secao=oficina">Testar oficina de documentos D&amp;D</a><a href="/campanhas-demo.html">Testar demais ferramentas de campanha</a><small>Dados fictícios. Não acessa nem altera suas campanhas reais.</small></div>
      <button type="button" className="jornadas-clean__primary" disabled={loading} onClick={loginGoogle}>Continuar com Google</button>
      <form onSubmit={loginMail}><label>Ou receba um link por e-mail<input type="email" placeholder="Seu e-mail" value={email} onChange={e=>setEmail(e.target.value)} required/></label><button disabled={loading}>{loading?'Enviando…':'Enviar link de acesso'}</button></form>
      
      <a href="/campanhas?demo=ordem">Experimentar Central OP sem conta</a><small>O modo teste é local e não acessa suas campanhas reais. Para criar fichas sem conta, volte à <a href="/">Home do PJLite</a>.</small>
     </section>:
     <>
      {tab==='campaigns'&&<div className="jornadas-clean__main">
       {groupsFor===account.id?<JornadasPanel key={account.id} account={account} groups={groups}
        onRefreshGroups={refresh} onJoin={joinGroupByCode} inviteUrl={inviteUrl} clearInvite={clearInvite}
        night={['dark','cyberpunk','fabula','jojo4','jojo9','ordem','3det'].includes(theme)}/>
        :error?<button type="button" className="jl-action" onClick={()=>{setError('');refresh()}}>Recarregar grupos</button>:<p role="status">Carregando grupos…</p>}
      </div>}
      {tab==='groups'&&(groups.find(g=>g.id===groupRoom)?<GroupRoom key={groupRoom} group={groups.find(g=>g.id===groupRoom)} account={account} onRefresh={refresh} onBack={()=>setGroupRoom('')}/>:<div className="jornadas-clean__groups">
       <div className="jornadas-clean__group-actions">
        <form className="jornadas-clean__box" onSubmit={register}><h2>♟ Criar grupo de mestre</h2><p>Crie sua mesa e receba um código de convite para compartilhar com os jogadores.</p><label>Nome do grupo<input value={newGroup} maxLength={80} onChange={e=>setNewGroup(e.target.value)} placeholder="Ex.: Mesa do Abismo" required/></label><button className="jornadas-clean__primary" disabled={loading}>+ Criar grupo de mestre</button></form>
        <form className="jornadas-clean__box" onSubmit={join}><h2>✉ Entrar com convite</h2><p>Recebeu um código do mestre? Entre no grupo e abra as campanhas disponíveis.</p><label>Código ou link de convite<input value={invite} onChange={e=>setInvite(e.target.value)} maxLength={512} placeholder="LITE-XXXXXX" required/></label><button disabled={loading}>Continuar</button></form>
       </div>
       <div className="jornadas-clean__box"><div className="jornadas-clean__listhead"><h2>Meus grupos ({groups.length})</h2><button type="button" onClick={refresh}>↻ Atualizar</button></div>
        {groups.length===0?<p>Nenhum grupo ainda. Crie um ou utilize um convite.</p>:<div className="jornadas-clean__group-list">{groups.map(g=><article key={g.id}><div><strong>♟ {g.name}</strong><small>{g.isOwner?'Você é o mestre':'Você é jogador'} · {g.members?.length||1} membro(s)</small></div>{g.isOwner&&<div className="jornadas-clean__invite"><span>Convide os jogadores com este código:</span><code>{g.invite_code}</code><button type="button" onClick={async()=>{try{if(!navigator.clipboard?.writeText)throw new Error('clipboard');await navigator.clipboard.writeText(g.invite_code);setNotice('Código copiado.')}catch{setError('Copie manualmente o código exibido.')}}}>Copiar</button><button type="button" disabled={loading} onClick={()=>rotate(g)}>Novo código</button></div>}{g.isOwner&&!g.is_dm&&<button type="button" onClick={()=>run(async()=>{await setGroupMaster(g.id,true);await refresh()},'Grupo habilitado para criar campanhas.')}>Ativar mestre</button>}<button type="button" className="jornadas-clean__enter" onClick={()=>setGroupRoom(g.id)}>Abrir grupo →</button></article>)}</div>}
       </div>
      </div>)}

      {tab==='forum'&&<CommunityPanel key={account.id} account={account}/>}
      {tab==='account'&&<div className="jornadas-clean__box jornadas-clean__account">
        <div className="jornadas-clean__identity"><div className="jornadas-clean__avatar">{account.avatar?<img src={account.avatar} alt=""/>:account.name.charAt(0).toUpperCase()}</div><div><strong>{account.name}</strong><small>{account.email}</small><span>● Conta conectada</span></div></div>
        <p>Suas campanhas e conversas são compartilhadas com os grupos aos quais você pertence. As fichas são criadas e sincronizadas na Home.</p>
        <div className="jornadas-account-achievements"><strong>🏆 Conquistas</strong>
          <label className="pjlite-cloud-achievement-switch">
            <input type="checkbox" checked={achievementsOn} onChange={event=>toggleAchievements(event.target.checked)}/>
            <span>{achievementsOn?'ON · Ícones visíveis':'OFF · Totalmente oculto'}</span>
          </label>
          <small>Essa configuração vale também para a Home e não altera nenhuma conquista.</small>
          <AchievementList key={account.id} account={account} achievements={achievements}/>
        </div>
        <div className="jornadas-clean__account-actions"><button type="button" onClick={()=>navigate('campaigns')}>🧭 Minhas campanhas</button><button type="button" onClick={()=>navigate('groups')}>♟ Meus grupos</button><a href="/conta">☁ Configurações e sincronização →</a></div>
        <button type="button" className="jornadas-clean__logout" disabled={loading} onClick={logout}>Sair da Conta Lite</button>
       </div>}
     </>}
   </div>
  </div>
  {!embedded&&<AchievementCorner key={account?.id||"anonymous"} account={account} achievements={achievements} enabled={achievementsOn}/>}
  {!embedded&&<footer className="jornadas-site__footer">PJ Lite · Campanhas vinculadas à Conta Lite · <a href="/">Voltar à Home</a></footer>}
 </main>;
}
