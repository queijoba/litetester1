import {createPortal} from 'react-dom';
import {accountTab,ACCOUNT_TABS,navigateLite,safeBrowserReturn} from '../appRoutes.js';
import * as React from 'react';
import {
  isSupabaseConfigured,
  getSession,
  signInWithGoogle,
  signInWithOtp,
  signOut,
  onAuthStateChange,
  getProfile,
  getMyAchievements,
  pushSheets,
  pullSheets,
  deleteRemoteSheets,
  fetchDeletedSheetIds,
  listGroups,
  createGroup,
  joinGroupByCode,
  rotateGroupCode,
  deleteGroup,
  shareSheetToEmail,
  shareSheetToGroup,
  listInbox,
  markShareImported,
  dismissShare,
} from './supabaseCloud.js';
import AdminCloudPanel from './AdminCloudPanel.jsx';
import CommunityPanel from './CommunityPanel.jsx';
import AccountChatPanel from './AccountChatPanel.jsx';
import './account-achievements.css';
import {AchievementCorner,AchievementList} from './AchievementProfile.jsx';
import PlayerProfile from './PlayerProfile.jsx';
import {rememberCloudOwner,getPendingSheetDeletions,clearPendingSheetDeletions,withoutPendingDeletions,getLastCloudOwner} from './cloudSheetDeletions.js';
import {reconcileSheetSync,filterSheetsByIds,sameSheetList,localSheetStamp,cloudSheetStamp} from './sheetSyncMerge.js';
import {setGroupMaster} from './jornadasCloud.js';

const STORAGE_KEY = 'dragonbane_saved_characters';
const THREAT_STORAGE_KEY = 'dragonbane_saved_threats';
const ROTA_ZERO_DRIVE_URL='https://drive.google.com/drive/folders/1MVLTsPPATBGd910JWD5j1zYd3A779ytu?usp=drive_link';

const sheetName = item => String(item?.bio?.nome || item?.nome || item?.name || 'Ficha sem nome').trim() || 'Ficha sem nome';
const systemName = item => String(item?.system || 'RPG').replace('dnd5e', 'D&D 5.5e').replace('fabulaUltima', 'Fabula Ultima').replace(/^3det$/, '3DeT Victory').replace('cyberpunkRed','Cyberpunk RED').replace('morkBorg','MÖRK BORG').replace('pathfinder2e','Pathfinder 2e').replace('alpha3det','3D&T Alpha');

const groupMemberTags = member => Array.isArray(member?.achievementTags) ? member.achievementTags : [];
const visibleAchievement = tag => String(tag?.category||'').toUpperCase()==='EVENTO'||/rz-88|rota.zero/i.test(String(tag?.id||tag?.achievement_id||'')+' '+String(tag?.label||'')) ? 'Conquista' : String(tag?.label||'Conquista');

const GroupMemberProfile = ({ member, currentUserId }) => {
  const tags = groupMemberTags(member);
  const name = String(member?.name || (member?.userId === currentUserId ? 'Você' : 'Jogador')).trim() || 'Jogador';
  const role = member?.role === 'owner' ? 'Dono do grupo' : 'Membro';
  return <div className="pjlite-cloud-member">
    <div className="pjlite-cloud-member__avatar">
      {member?.avatar?<img src={member.avatar} alt="" />:<span>{name.charAt(0).toUpperCase()}</span>}
    </div>
    <div className="pjlite-cloud-member__main">
      <div className="pjlite-cloud-member__name"><strong>{name}</strong>{member?.userId===currentUserId&&<em>Você</em>}</div>
      <small>{role}</small>
      <div className="pjlite-cloud-member__tags">
        {tags.length?tags.map(tag=><span key={tag.id||tag.label} className="pjlite-cloud-member-tag" title="Conquista desbloqueada">{visibleAchievement(tag)}</span>):<span className="pjlite-cloud-member-tag is-empty">Sem conquistas</span>}
      </div>
    </div>
  </div>;
};

export default function RealCloudPanel({ savedChars, savedThreats, setSavedChars, setSavedThreats, showToast, editorOpen=false }) {
  const [open, setOpen] = React.useState(false);
  const [directAccount,setDirectAccount]=React.useState(()=>!!accountTab(location.pathname,location.search));
  const [accountSlot,setAccountSlot]=React.useState(null);
  const [accountContentSlot,setAccountContentSlot]=React.useState(null);
  React.useEffect(()=>{const find=()=>setAccountContentSlot(document.getElementById("lite-account-content-slot"));find();const observer=new MutationObserver(find);observer.observe(document.body,{childList:true,subtree:true});return()=>observer.disconnect()},[]);
  const [editorSlot,setEditorSlot]=React.useState(null);
  React.useEffect(()=>{setAccountSlot(document.getElementById('lite-account-slot'));setEditorSlot(document.getElementById('lite-editor-sync-slot'))},[editorOpen]);
  const toastRef=React.useRef(showToast);
  toastRef.current=showToast;
  const goAccountTab=next=>{setTab(next);if(directAccount)navigateLite('/conta/'+ACCOUNT_TABS[next],{replace:true});};
  const closeAccount=()=>{setOpen(false);if(directAccount)navigateLite('/fichas');};
  const [tab, setTab] = React.useState('sync');
  const [session, setSession] = React.useState(null);
  const [profile, setProfile] = React.useState(null);
  const [status, setStatus] = React.useState('idle');
  const [lastSync, setLastSync] = React.useState('');
  const [remoteCount, setRemoteCount] = React.useState(0);
  const [groups, setGroups] = React.useState([]);
  const [inbox, setInbox] = React.useState([]);
  const [emailDraft, setEmailDraft] = React.useState('');
  const [groupName, setGroupName] = React.useState('');
  const [createAsDm, setCreateAsDm] = React.useState(false);
  const [achievements, setAchievements] = React.useState([]);
  const [achievementsOn,setAchievementsOn] = React.useState(true);
  const [inviteCode, setInviteCode] = React.useState('');
  const [shareDraft, setShareDraft] = React.useState({ sheetId: '', email: '', groupId: '' });
  const timerRef = React.useRef(null);
  const initializedRef = React.useRef(false);
  const currentOwnerRef = React.useRef(null);
  const syncQueueRef=React.useRef(Promise.resolve());
  const lastNetworkRef=React.useRef(0);
  const runSerialized=React.useCallback(job=>{
    const next=syncQueueRef.current.then(job,job);
    syncQueueRef.current=next.catch(()=>{});
    return next;
  },[]);

  const account = session?.user ? {
    id: session.user.id,
    email: session.user.email || '',
    name: profile?.display_name || session.user.user_metadata?.full_name || session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Jogador',
    avatar: profile?.avatar_url || session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture || '',
  } : null;

  const isAdmin = String(account?.email || '').trim().toLowerCase() === 'nickreisgg55@gmail.com';

  const pendingInbox = inbox.filter(item => item.status === 'pending');
  const argUnlocked=achievements.some(x=>String(x.achievement_id||'').toLowerCase()==='rz-88');
  const achievementKey='pjlite_achievements_on_v1_'+(account?.id||'anonymous');
  React.useEffect(()=>{if(!account){setAchievements([]);return;}let active=true;
   setAchievements([]);
   const read=()=>{try{if(active)setAchievementsOn(localStorage.getItem(achievementKey)!=='0')}catch{if(active)setAchievementsOn(true)}};read();
   const changed=e=>{if(!e.key||e.key===achievementKey)read()};
   window.addEventListener('storage',changed);window.addEventListener('pjlite:achievements-visibility',read);
   getMyAchievements().then(rows=>{if(active)setAchievements(rows||[])}).catch(err=>console.error('Conta Lite: conquistas',err));
   return()=>{active=false;window.removeEventListener('storage',changed);window.removeEventListener('pjlite:achievements-visibility',read)};
  },[account?.id]);
  const toggleAchievements=next=>{
   setAchievementsOn(next);
   try{localStorage.setItem(achievementKey,next?'1':'0')}catch{}
   // Mantenha a mesma preferência em Jornadas, na Home e em outras abas.
   window.dispatchEvent(new CustomEvent('pjlite:achievements-visibility',{detail:{enabled:next}}));
  };
  const allSheets = [
    ...savedChars.map(item => ({ key: 'pc:' + item.id, item })),
    ...savedThreats.map(item => ({ key: 'threat:' + item.id, item })),
  ];

  const refreshSocial = React.useCallback(async () => {
    if (!session?.user) {
      setGroups([]);
      setInbox([]);
      return;
    }
    try {
      const [nextGroups, nextInbox] = await Promise.all([listGroups(), listInbox()]);
      window.dispatchEvent(new CustomEvent('pjlite:jornadas-changed'));
      setGroups(nextGroups || []);
      setInbox(nextInbox || []);
    } catch (error) {
      console.error('Conta Lite: falha ao atualizar grupos/recebidos', error);
    }
  }, [session?.user?.id]);

  const flushDeletions = React.useCallback(async()=>{
    const ownerId=session?.user?.id;
    if(!ownerId)return 0;
    const pending=getPendingSheetDeletions(ownerId);
    if(!pending.length)return 0;
    const count=await deleteRemoteSheets(pending);
    clearPendingSheetDeletions(ownerId,pending);
    return count;
  },[session?.user?.id]);

  const readCurrentLocal=()=>{
    const safe=(key,fallback)=>{try{const data=JSON.parse(localStorage.getItem(key)||'null');return Array.isArray(data)?data:fallback}catch{return fallback}};
    return [safe(STORAGE_KEY,savedChars),safe(THREAT_STORAGE_KEY,savedThreats)];
  };

  const syncNow=React.useCallback(async(silent=false,applyDeletions=false)=>{
    const ownerId=session?.user?.id;
    if(!ownerId)return false;
    return runSerialized(async()=>{
      if(currentOwnerRef.current!==ownerId)return false;
      setStatus('syncing');
      try{
        // Não enviar automaticamente fichas locais de outra conta à nuvem.
        const lastOwner=getLastCloudOwner();
        if(lastOwner&&lastOwner!==ownerId)throw new Error('cloud_owner_mismatch');
        rememberCloudOwner(ownerId);
        // O ciclo automático só acrescenta/atualiza. Exclusões só são
        // aplicadas por Mesclar da nuvem com confirmação explícita.
        const deletedCount=applyDeletions?await flushDeletions():0;
        const remoteDeleted=await fetchDeletedSheetIds();
        const before=await pullSheets();
        if(currentOwnerRef.current!==ownerId)return false;
        const blocked=[...remoteDeleted,...getPendingSheetDeletions(ownerId)];
        const [nowChars,nowThreats]=readCurrentLocal();
        const mergedChars=reconcileSheetSync(nowChars,before.filter(r=>r.sheet_type==='pc'),blocked,applyDeletions);
        const mergedThreats=reconcileSheetSync(nowThreats,before.filter(r=>r.sheet_type!=='pc'),blocked,applyDeletions);
        // Não escrever snapshot antigo após um await. As próximas gravações
        // sempre partem do armazenamento atual, inclusive importações.
        if(!sameSheetList(nowChars,mergedChars)){
          localStorage.setItem(STORAGE_KEY,JSON.stringify(mergedChars));setSavedChars(mergedChars);
        }
        if(!sameSheetList(nowThreats,mergedThreats)){
          localStorage.setItem(THREAT_STORAGE_KEY,JSON.stringify(mergedThreats));setSavedThreats(mergedThreats);
        }
        await pushSheets(filterSheetsByIds(mergedChars,blocked),filterSheetsByIds(mergedThreats,blocked));
        const rows=await pullSheets();
        if(currentOwnerRef.current!==ownerId)return false;
        const finalBlocked=[...blocked,...getPendingSheetDeletions(ownerId)];
        const [latestChars,latestThreats]=readCurrentLocal();
        // Importações feitas durante upload também ficam preservadas.
        const finalChars=reconcileSheetSync(latestChars,rows.filter(r=>r.sheet_type==='pc'),finalBlocked,applyDeletions);
        const finalThreats=reconcileSheetSync(latestThreats,rows.filter(r=>r.sheet_type!=='pc'),finalBlocked,applyDeletions);
        if(!sameSheetList(latestChars,finalChars)){
          localStorage.setItem(STORAGE_KEY,JSON.stringify(finalChars));setSavedChars(finalChars);
        }
        if(!sameSheetList(latestThreats,finalThreats)){
          localStorage.setItem(THREAT_STORAGE_KEY,JSON.stringify(finalThreats));setSavedThreats(finalThreats);
        }
        if(currentOwnerRef.current!==ownerId)return false;
        setRemoteCount(rows.length);
        const now=new Date().toISOString();
        setLastSync(now);
        lastNetworkRef.current=Date.now();
        const [checkChars,checkThreats]=readCurrentLocal();
        const remoteById=new Map(rows.map(row=>[String(row.local_id),row]));
        const pending=[...checkChars,...checkThreats].some(item=>{
          const row=remoteById.get(String(item.id));
          return !row || localSheetStamp(item)>cloudSheetStamp(row);
        });
        const deletionPending=getPendingSheetDeletions(ownerId).length>0||[...checkChars,...checkThreats].some(item=>finalBlocked.includes(String(item.id)));
        setStatus(deletionPending?'merge-needed':pending?'pending':'synced');
        initializedRef.current=true;
        if(!silent){
          if(deletionPending)toastRef.current('Fichas locais preservadas. Use Mesclar da nuvem para revisar exclusões pendentes.');
          else if(pending)toastRef.current('Alterações locais pendentes; a próxima sincronização tentará novamente.');
          else if(deletedCount)toastRef.current('☁️ '+deletedCount+' exclusão(ões) confirmada(s) na nuvem.');
          else toastRef.current('☁️ Fichas verificadas e sincronizadas.');
        }
        return true;
      }catch(error){
        console.error('Conta Lite: falha ao reconciliar fichas',error);
        if(currentOwnerRef.current===ownerId)setStatus('error');
        if(!silent)toastRef.current(error?.message==='cloud_owner_mismatch'
          ?'Outra Conta Lite foi usada neste dispositivo. Faça backup antes de trocar de conta para não misturar fichas.'
          :'Falha ao sincronizar fichas; as alterações locais foram preservadas. Tente novamente.');
        return false;
      }
    });
  },[session?.user?.id,flushDeletions,runSerialized,setSavedChars,setSavedThreats]);

  const pullAndMerge=React.useCallback(()=>{
    if(window.confirm('Mesclar também aplicará exclusões registradas explicitamente em outros dispositivos. Fichas novas/importadas e fichas sem registro de exclusão serão preservadas. Continuar?'))return syncNow(false,true);
  },[syncNow]);

  React.useEffect(() => {
    const sync=()=>{const direct=accountTab(location.pathname,location.search);setDirectAccount(!!direct);setOpen(!!direct);if(direct)setTab(direct)};
    sync();window.addEventListener('pjlite:navigate',sync);window.addEventListener('popstate',sync);
    return()=>{window.removeEventListener('pjlite:navigate',sync);window.removeEventListener('popstate',sync)};
  }, []);

  React.useEffect(() => {
    if (!session?.user) return;
    let returnTo = '';
    try { returnTo = String(localStorage.getItem('pjlite_auth_return_v1') || ''); } catch {}
    if (!returnTo) return;
    try { localStorage.removeItem('pjlite_auth_return_v1'); } catch {}
    const destination=safeBrowserReturn(returnTo,window.location.origin);
    if(!destination)return;
    const timer = setTimeout(() => window.location.replace(destination), 220);
    return () => clearTimeout(timer);
  }, [session?.user?.id]);

  React.useEffect(() => {
    let active = true;
    const updateSession=next=>{
      if(!active)return;
      const nextId=next?.user?.id||null;
      // TOKEN_REFRESHED não é troca de conta. Não desligar a sincronização.
      if(currentOwnerRef.current!==nextId)initializedRef.current=false;
      currentOwnerRef.current=nextId;
      setSession(next);
    };
    getSession().then(updateSession).catch(error => console.error('Conta Lite: sessão', error));
    const unsubscribe = onAuthStateChange(updateSession);
    return () => { active = false; unsubscribe?.(); };
  }, []);

  React.useEffect(() => {
    if (!session?.user) {
      setProfile(null);
      setRemoteCount(0);
      setLastSync('');
      setStatus('idle');
      return;
    }
    let active = true;
    (async () => {
      try {
        const nextProfile = await getProfile();
        if (active) setProfile(nextProfile);
        await refreshSocial();
        if (!initializedRef.current) {
          // Uma única reconciliação não destrutiva no login. Não assumir
          // sucesso quando houve erro de rede ou permissão.
          const worked=await syncNow(true,false);
          if(active&&worked)initializedRef.current=true;
        }
      } catch (error) {
        console.error('Conta Lite: inicialização', error);
        if (active) setStatus('error');
      }
    })();
    return () => { active = false; };
  }, [session?.user?.id]);

  React.useEffect(() => {
    if (!session?.user || !initializedRef.current) return;
    setStatus('pending');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => syncNow(true,false), 1200);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [savedChars, savedThreats, session?.user?.id]);

  React.useEffect(()=>{
    if(!session?.user)return;
    const refresh=()=>{
      if(document.visibilityState==='hidden')return;
      if(Date.now()-lastNetworkRef.current<3000)return;
      void syncNow(true,false);
    };
    window.addEventListener('focus',refresh);
    window.addEventListener('online',refresh);
    document.addEventListener('visibilitychange',refresh);
    const interval=window.setInterval(refresh,10000);
    return ()=>{
      window.removeEventListener('focus',refresh);
      window.removeEventListener('online',refresh);
      document.removeEventListener('visibilitychange',refresh);
      window.clearInterval(interval);
    };
  },[session?.user?.id,syncNow]);

  const handleGoogle = async () => {
    try { await signInWithGoogle(); }
    catch (error) {
      console.error('Conta Lite: Google OAuth', error);
      toastRef.current(error?.message?.includes('provider') ? 'Login Google ainda precisa ser ativado no Supabase.' : 'Não foi possível abrir o login Google.');
    }
  };

  const handleEmail = async () => {
    const email = String(emailDraft || '').trim().toLowerCase();
    if (!email.includes('@')) return toastRef.current('Digite um e-mail válido.');
    try {
      await signInWithOtp(email);
      toastRef.current('✉️ Link de acesso enviado para o seu e-mail.');
      setEmailDraft('');
    } catch (error) {
      console.error('Conta Lite: magic link', error);
      toastRef.current('Não foi possível enviar o link de acesso.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      setSession(null);
      setTab('sync');
      if(directAccount)navigateLite('/conta',{replace:true});else setOpen(false);
      toastRef.current('Conta Lite desconectada. Suas fichas locais foram mantidas.');
    } catch (error) {
      console.error('Conta Lite: logout', error);
      toastRef.current('Não foi possível sair da Conta Lite.');
    }
  };

  const toggleDm=async(group)=>{
    try{
      await setGroupMaster(group.id,!group.is_dm);
      await refreshSocial();
      toastRef.current(group.is_dm?'Modo DM desativado.':'Modo DM ativado. Este grupo pode criar Jornadas.');
    }catch(error){console.error('Modo DM:',error);toastRef.current('Não foi possível modificar o modo DM.');}
  };

    const handleCreateGroup = async () => {
    if (!groupName.trim()) return toastRef.current('Dê um nome ao grupo.');
    try {
      const group = await createGroup(groupName);
      if(createAsDm)await setGroupMaster(group.id,true);
      setGroupName('');
      setCreateAsDm(false);
      await refreshSocial();
      toastRef.current('Grupo criado. Código: ' + group.invite_code);
    } catch (error) {
      console.error('Conta Lite: criar grupo', error);
      toastRef.current('Não foi possível criar o grupo.');
    }
  };

  const handleJoin = async () => {
    if (!inviteCode.trim()) return toastRef.current('Digite o código do grupo.');
    try {
      const joined = await joinGroupByCode(inviteCode);
      setInviteCode('');
      await refreshSocial();
      toastRef.current('✓ Você entrou em ' + (joined?.group_name || 'um grupo') + '.');
    } catch (error) {
      console.error('Conta Lite: entrar no grupo', error);
      toastRef.current('Código inválido ou grupo indisponível.');
    }
  };

  const handleRotate = async group => {
    if (!window.confirm('Gerar um novo código? O código anterior deixará de funcionar.')) return;
    try {
      const code = await rotateGroupCode(group.id);
      await refreshSocial();
      toastRef.current('Novo código: ' + code);
    } catch (error) {
      console.error('Conta Lite: novo código', error);
      toastRef.current('Não foi possível gerar um novo código.');
    }
  };

  const handleDeleteGroup = async group => {
    if (!window.confirm('Remover este grupo?')) return;
    try {
      await deleteGroup(group.id);
      await refreshSocial();
      toastRef.current('Grupo removido.');
    } catch (error) {
      console.error('Conta Lite: excluir grupo', error);
      toastRef.current('Não foi possível remover o grupo.');
    }
  };

  const handleShare = async () => {
    const entry = allSheets.find(x => x.key === shareDraft.sheetId);
    if (!entry) return toastRef.current('Escolha uma ficha.');
    try {
      await syncNow(true);
      if (shareDraft.groupId) {
        const count = await shareSheetToGroup(entry.item.id, shareDraft.groupId);
        toastRef.current('📨 Ficha enviada para ' + count + (count === 1 ? ' pessoa.' : ' pessoas.'));
      } else {
        if (!String(shareDraft.email).includes('@')) return toastRef.current('Informe o e-mail do destinatário.');
        await shareSheetToEmail(entry.item.id, shareDraft.email);
        toastRef.current('📨 Ficha compartilhada.');
      }
      setShareDraft(v => ({ ...v, email: '' }));
      await refreshSocial();
    } catch (error) {
      console.error('Conta Lite: compartilhar', error);
      if (String(error?.message || '').includes('recipient_not_found')) toastRef.current('Essa pessoa ainda não possui uma Conta Lite.');
      else toastRef.current('Não foi possível compartilhar a ficha.');
    }
  };

  const handleImport = async packet => {
    try {
      const source = JSON.parse(JSON.stringify(packet.payload || {}));
      const now = new Date().toISOString();
      source.id = 'shared-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
      source.meta = { ...(source.meta || {}), createdAt: now, updatedAt: now, sharedFrom: packet.sender_id || '' };
      if (packet.sheet_type === 'pc') {
        const next = [...savedChars, source];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setSavedChars(next);
      } else {
        const next = [...savedThreats, source];
        localStorage.setItem(THREAT_STORAGE_KEY, JSON.stringify(next));
        setSavedThreats(next);
      }
      await markShareImported(packet.id);
      await refreshSocial();
      toastRef.current('✓ Ficha incluída nas suas fichas.');
    } catch (error) {
      console.error('Conta Lite: importar recebida', error);
      toastRef.current('Não foi possível incluir a ficha.');
    }
  };

  const handleDismiss = async packet => {
    try {
      await dismissShare(packet.id);
      await refreshSocial();
      toastRef.current('Compartilhamento descartado.');
    } catch (error) {
      console.error('Conta Lite: descartar recebida', error);
      toastRef.current('Não foi possível descartar o compartilhamento.');
    }
  };

  if (!isSupabaseConfigured) return null;

  if(editorOpen)return editorSlot&&createPortal(<span className="text-[11px] text-white" role="status">{account?(status==='synced'?'☁ Nuvem atualizada':status==='error'?'☁ Erro na nuvem':status==='merge-needed'?'☁ Revisar exclusões na Conta Lite':status==='pending'?'☁ Pendente':'☁ Sincronizando…'):'Local • entre na Conta Lite'} {account&&<button type="button" onClick={()=>syncNow(false,false)} className="underline">Sincronizar</button>}</span>,editorSlot);
  return <>
    <AchievementCorner key={account?.id||"anonymous"} account={account} achievements={achievements} enabled={achievementsOn}/>
    {accountSlot&&createPortal(<a className="lite-top-account lite-account-unified" href="/conta" onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigateLite('/conta')}} title={account?'Minha conta e sincronização':'Entrar na Conta Lite'}>
        <span className="lite-profile-avatar">{account?.avatar?<img src={account.avatar} alt=""/>:account?String(account.name||'?').charAt(0).toUpperCase():'♙'}</span>
        <span>{account?.name||'Minha conta'}{account&&<small>{status==='error'?'Erro na nuvem':status==='merge-needed'?'Revisar exclusões':status==='syncing'||status==='pending'?'Sincronizando…':'Conta Lite'}</small>}</span>
        {pendingInbox.length>0&&<span className="pjlite-cloud-notification">{pendingInbox.length}</span>}
      </a>,accountSlot)}


    {open&&(!directAccount||accountContentSlot)&&createPortal(<div className={"pjlite-cloud-settings-shell no-print lite-account-shell"+(directAccount?" lite-account-direct":"")} onMouseDown={e=>{if(e.target===e.currentTarget)closeAccount()}}>
      <section className="pjlite-cloud-settings" role="dialog" aria-modal="true" aria-label="Conta e Nuvem">
        <header className="pjlite-cloud-settings__header">
          <div><span className="pjlite-cloud-settings__eyebrow">PJ LITE · PERFIL ONLINE</span><h2>Minha conta</h2></div><a className="lite-account-campaign-link" href="/campanhas">Campanhas ↗</a>
          <button type="button" className="pjlite-cloud-settings__close" onClick={closeAccount} aria-label="Fechar conta e voltar para fichas" title="Voltar para fichas"><span aria-hidden="true">×</span></button>
        </header>
        <div className="pjlite-cloud-settings__tabs">
          <button type="button" className={tab==='sync'?'active':''} onClick={()=>goAccountTab('sync')}>☁ Sincronização</button>
          <button type="button" className={tab==='groups'?'active':''} onClick={()=>goAccountTab('groups')}>♟ Grupos</button>
          <button type="button" className={tab==='chat'?'active':''} onClick={()=>goAccountTab('chat')}>💬 Chat</button>
          <button type="button" className={tab==='inbox'?'active':''} onClick={()=>goAccountTab('inbox')}>✉ Recebidos {pendingInbox.length>0&&<span className="pjlite-cloud-tab-badge">{pendingInbox.length}</span>}</button>
          <button type="button" className={tab==='forum'?'active':''} onClick={()=>goAccountTab('forum')}>💬 Fórum</button>
          {isAdmin&&<button type="button" className={tab==='admin'?'active':''} onClick={()=>goAccountTab('admin')}>⚙ Administração</button>}
        </div>
        <div className="pjlite-cloud-settings__content">
          {!account ? <>
            <div className="pjlite-cloud-settings__intro"><span className="pjlite-cloud-settings__mark">☁</span><div><strong>Conta Lite real</strong><p>Suas fichas continuam locais, mas ao entrar elas também poderão ser sincronizadas entre dispositivos pelo Supabase.</p></div></div>
            <button type="button" className="pjlite-cloud-google pjlite-cloud-google--wide" onClick={handleGoogle}><span>G</span> Continuar com Google</button>
            <div className="pjlite-cloud-settings__group"><h3>Entrar por e-mail</h3><p>Use o e-mail da sua Conta Lite para sincronizar suas fichas e grupos.</p><div className="pjlite-cloud-form-stack"><label><span>E-mail</span><input type="email" value={emailDraft} onChange={e=>setEmailDraft(e.target.value)} placeholder="voce@gmail.com" onKeyDown={e=>{if(e.key==='Enter')handleEmail()}}/></label><button type="button" className="secondary" onClick={handleEmail}>Enviar link de acesso</button></div></div>
            <div className="pjlite-cloud-settings__hint">Para experimentar as Jornadas sem login, abra a página 🧭 Jornadas no menu principal do PJ Lite.</div>
          </> : tab==='sync' ? <>
            <div className="pjlite-cloud-settings__account">
              <div className="pjlite-cloud-avatar">{account.avatar?<img src={account.avatar} alt="" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'50%'}}/>:String(account.name||account.email||'?').charAt(0).toUpperCase()}</div>
              <div className="min-w-0"><strong>{account.name}</strong><small>{account.email}</small></div>
              <span className={'pjlite-cloud-state pjlite-cloud-state--'+status}>{status==='syncing'?'Sincronizando…':status==='merge-needed'?'Exclusões aguardam mesclagem':status==='pending'?'Alterações pendentes':status==='error'?'Erro':status==='synced'?'☁ Sincronizado':'Aguardando sincronização'}</span>
            </div>
            <PlayerProfile key={account.id} account={account} achievements={achievements} groups={groups} onProfileChange={next=>setProfile(prev=>({...prev,...next}))}/>
            <div className="pjlite-cloud-settings__stats"><div><span>Neste dispositivo</span><strong>{savedChars.length+savedThreats.length}</strong><small>fichas</small></div><div><span>Nuvem real</span><strong>{remoteCount}</strong><small>fichas</small></div><div><span>Última sincronização</span><strong>{lastSync?new Date(lastSync).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'—'}</strong><small>{lastSync?new Date(lastSync).toLocaleDateString('pt-BR'):'Ainda não'}</small></div></div>
            <div className="pjlite-cloud-settings__group"><h3>Sincronização</h3><p><strong>Sincronização automática e Sincronizar agora</strong> enviam e recebem fichas novas e alterações, sem apagar nenhuma ficha. <strong>Mesclar da nuvem</strong> é a única ação que aplica exclusões já registradas, mediante confirmação. ZIPs e códigos importados são fichas independentes e protegidas de exclusões antigas.</p><div className="pjlite-cloud-actions"><button type="button" onClick={()=>syncNow(false,false)}>☁ Sincronizar agora</button><button type="button" onClick={pullAndMerge}>↧ Mesclar da nuvem</button></div></div>
            <div className="pjlite-cloud-settings__group"><h3>🏆 Conquistas</h3><p>Em ON, um pequeno carrossel de ícones aparece no canto da tela. Em OFF, o ícone fica totalmente oculto. Suas conquistas continuam na conta.</p><label className="pjlite-cloud-achievement-switch"><input type="checkbox" checked={achievementsOn} onChange={e=>toggleAchievements(e.target.checked)}/> <strong>{achievementsOn?'ON • ícones visíveis':'OFF • totalmente oculto'}</strong></label><AchievementList key={account.id} account={account} achievements={achievements}/></div>
            <div className="pjlite-cloud-settings__group pjlite-cloud-settings__group--quiet"><h3>Conversas dos grupos</h3><p>O chat das campanhas também fica na aba <strong>💬 Chat</strong> da Conta Lite. Cada grupo tem sua própria conversa privada.</p><button type="button" onClick={()=>setTab('chat')}>💬 Abrir Chat</button></div>
            <div className="pjlite-cloud-settings__group pjlite-cloud-settings__group--quiet"><h3>Conta</h3><div className="pjlite-cloud-actions"><button type="button" className="secondary" onClick={handleLogout}>Sair da Conta Lite</button></div></div>
          </> : tab==='chat' ? <AccountChatPanel account={account} showToast={showToast} /> : tab==='groups' ? <>
            <div className="pjlite-cloud-settings__group"><h3>Compartilhar ficha</h3><p>Envie uma cópia para uma pessoa que já tenha Conta Lite ou para um grupo inteiro.</p><div className="pjlite-cloud-form-stack"><label><span>Ficha</span><select value={shareDraft.sheetId} onChange={e=>setShareDraft(v=>({...v,sheetId:e.target.value}))}><option value="">Escolha uma ficha…</option>{allSheets.map(entry=><option key={entry.key} value={entry.key}>{sheetName(entry.item)} • {systemName(entry.item)}</option>)}</select></label><div className="pjlite-cloud-form-split"><label><span>Grupo</span><select value={shareDraft.groupId} onChange={e=>setShareDraft(v=>({...v,groupId:e.target.value,email:e.target.value?'':v.email}))}><option value="">Nenhum grupo</option>{groups.map(group=><option key={group.id} value={group.id}>{group.name} ({group.members?.length||0})</option>)}</select></label><label><span>Ou enviar para</span><input type="email" disabled={!!shareDraft.groupId} value={shareDraft.email} onChange={e=>setShareDraft(v=>({...v,email:e.target.value,groupId:''}))} placeholder="jogador@gmail.com"/></label></div><button type="button" className="pjlite-cloud-primary" onClick={handleShare}>Enviar cópia da ficha</button></div></div>
            <div className="pjlite-cloud-settings__group"><h3>Entrar em um grupo</h3><p>Digite o código recebido do mestre ou de outro jogador.</p><div className="pjlite-cloud-invite-join"><input value={inviteCode} onChange={e=>setInviteCode(e.target.value.toUpperCase())} placeholder="LITE-XXXXXX" maxLength={11}/><button type="button" className="pjlite-cloud-primary" onClick={handleJoin}>Entrar</button></div></div>
            <div className="pjlite-cloud-settings__group"><h3>Meus grupos</h3><div className="pjlite-cloud-form-stack"><label><span>Nome do grupo</span><input value={groupName} onChange={e=>setGroupName(e.target.value)} placeholder="Ex.: Mesa de sexta"/></label><label className="pjlite-cloud-achievement-switch"><input type="checkbox" checked={createAsDm} onChange={e=>setCreateAsDm(e.target.checked)}/><strong>DM — este grupo terá um mestre e poderá criar Jornadas</strong></label><button type="button" className="secondary" onClick={handleCreateGroup}>+ Criar grupo</button></div><div className="pjlite-cloud-groups-list">{groups.length===0?<div className="pjlite-cloud-empty">Nenhum grupo ainda.</div>:groups.map(group=><article key={group.id} className="pjlite-cloud-group-card"><div className="pjlite-cloud-group-card__head"><div><strong>{group.name}</strong><span>{group.isOwner?'Você criou este grupo':'Você participa deste grupo'} {group.is_dm?'• 🎲 DM':''}</span></div><small>{group.members?.length||0} {(group.members?.length||0)===1?'membro':'membros'}</small></div><div className="pjlite-cloud-group-members"><div className="pjlite-cloud-group-members__title"><span>PERFIS DO GRUPO</span><small>Conquistas públicas da Conta Lite</small></div><div className="pjlite-cloud-group-members__grid">{(group.members||[]).map(member=><GroupMemberProfile key={member.userId||member.user_id} member={member} currentUserId={account?.id}/>)}</div></div><div className="pjlite-cloud-invite"><div><span>Código de convite</span><code>{group.invite_code}</code></div><div className="pjlite-cloud-invite-actions"><button type="button" onClick={()=>navigator.clipboard?.writeText(group.invite_code).then(()=>toastRef.current('Código copiado.'))}>Copiar</button>{group.isOwner&&<button type="button" onClick={()=>handleRotate(group)}>↻ Novo código</button>}</div></div><div className="pjlite-cloud-group-master-actions">{group.isOwner&&<button type="button" className="secondary" onClick={()=>toggleDm(group)}>{group.is_dm?'✓ DM ativo • Desativar':'🎲 Ativar DM'}</button>}{group.is_dm&&<a href="/campanhas" className="pjlite-cloud-primary" style={{display:'inline-flex',alignItems:'center',textDecoration:'none'}}>🧭 Abrir Jornadas ↗</a>}{group.isOwner&&<button type="button" className="pjlite-cloud-icon-action" onClick={()=>handleDeleteGroup(group)} title="Remover grupo">×</button>}</div></article>)}</div></div>
          </> : tab==='forum' ? <CommunityPanel key={account.id} account={account}/> : tab==='admin'&&isAdmin ? <AdminCloudPanel account={account} showToast={showToast} /> : <>
            {argUnlocked&&<div className="pjlite-cloud-settings__group pjlite-cloud-arg-material"><h3>◆ Recompensa — Rota Zero</h3><p>Acesse os materiais do projeto Rota Zero disponíveis no Google Drive. O acesso depende das permissões da pasta.</p><a className="pjlite-cloud-primary" href={ROTA_ZERO_DRIVE_URL} target="_blank" rel="noopener noreferrer" aria-label="Abrir pasta Rota Zero no Google Drive">📁 Abrir Rota Zero no Drive ↗</a></div>}
            <div className="pjlite-cloud-settings__group"><h3>Fichas recebidas</h3><p>As fichas compartilhadas aparecem aqui antes de serem incluídas na sua biblioteca.</p><div className="pjlite-cloud-inbox">{pendingInbox.length===0?<div className="pjlite-cloud-empty"><strong>Nenhuma ficha nova.</strong><span>Novos compartilhamentos aparecerão aqui.</span></div>:pendingInbox.map(packet=><article key={packet.id} className="pjlite-cloud-inbox-card is-new"><div className="pjlite-cloud-inbox-icon">✉</div><div className="pjlite-cloud-inbox-main"><strong>{packet.name||sheetName(packet.payload)}</strong><span>{packet.system||systemName(packet.payload)}</span><small>Recebida em {new Date(packet.sent_at).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small><div className="pjlite-cloud-inbox-actions"><button type="button" className="pjlite-cloud-primary" onClick={()=>handleImport(packet)}>Incluir nas fichas</button><button type="button" className="secondary" onClick={()=>handleDismiss(packet)}>Descartar</button></div></div></article>)}</div></div>
          </>}
        </div>
      </section>
    </div>,directAccount?accountContentSlot:document.body)}
  </>;
}
