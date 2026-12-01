import CommunityForum from './CommunityForum.jsx';
import {AchievementBadges} from './AchievementBadges.jsx';
import {communityStats,listCommunityProfiles} from './communityCloud.js';
import * as React from 'react';
import { getAdminDashboard } from './supabaseCloud.js';
import './admin.css';

const ADMIN_EMAIL = 'nickreisgg55@gmail.com';

const dateTime = value => {
  if (!value) return 'Nunca';
  try {
    return new Date(value).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  } catch {
    return '—';
  }
};

const dateOnly = value => {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleDateString('pt-BR');
  } catch {
    return '—';
  }
};

const activityLabel = value => ({
  '24h': 'Últimas 24h',
  '7d': 'Últimos 7 dias',
  '30d': 'Últimos 30 dias',
  inactive: 'Sem login recente',
}[value] || 'Sem login recente');

const tagsOf = user => Array.isArray(user?.achievementTags) ? user.achievementTags : [];

const AchievementTags = ({user,compact=false})=>tagsOf(user).length?<AchievementBadges tags={tagsOf(user)} full={!compact}/>:<span className="pjlite-admin__no-tags">Sem conquistas</span>;

export default function AdminCloudPanel({ account, showToast }) {
  const [view, setView] = React.useState('overview');
  const [data, setData] = React.useState(null);
  const [forumStats,setForumStats]=React.useState(null);
  const [nicknames,setNicknames]=React.useState({});
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [query, setQuery] = React.useState('');
  const [selectedUserId, setSelectedUserId] = React.useState('');

  const isAdmin = String(account?.email || '').trim().toLowerCase() === ADMIN_EMAIL;

  const load = React.useCallback(async (silent = false) => {
    if (!isAdmin) return;
    setLoading(true);
    setError('');
    try {
      const next = await getAdminDashboard();
      setData(next);
      communityStats().then(setForumStats).catch(()=>setForumStats(null));
      listCommunityProfiles().then(rows=>setNicknames(Object.fromEntries(rows.map(r=>[r.user_id,r.nickname])))).catch(()=>setNicknames({}));
      if (!silent) showToast?.('✓ Estatísticas administrativas atualizadas.');
    } catch (err) {
      console.error('Conta Lite: painel administrativo', err);
      const message = String(err?.message || '');
      setError(message.includes('forbidden') ? 'Esta conta não possui acesso administrativo.' : 'Não foi possível carregar os dados administrativos.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, showToast]);

  React.useEffect(() => {
    load(true);
  }, [load]);

  if (!isAdmin) return null;

  const overview = data?.overview || {};
  const users = Array.isArray(data?.users) ? data.users.map(u=>({...u,name:nicknames[u.id]||u.name,originalName:nicknames[u.id]?u.name:null})) : [];
  const normalizedQuery = query.trim().toLowerCase();
  const filteredUsers = users.filter(user => {
    if (!normalizedQuery) return true;
    return String(user.email || '').toLowerCase().includes(normalizedQuery)
      || String(user.name || '').toLowerCase().includes(normalizedQuery)
      || String(user.originalName || '').toLowerCase().includes(normalizedQuery)
      || String(user.provider || '').toLowerCase().includes(normalizedQuery)
      || tagsOf(user).some(tag => String(tag.label||'').toLowerCase().includes(normalizedQuery) || String(tag.name||'').toLowerCase().includes(normalizedQuery));
  });
  const selectedUser = users.find(user => user.id === selectedUserId) || null;

  return <div className="pjlite-admin">
    <div className="pjlite-admin__head">
      <div>
        <span className="pjlite-admin__eyebrow">ACESSO EXCLUSIVO</span>
        <h3>Painel administrativo</h3>
        <p>Controle da comunidade, contas, conquistas e atividade do projeto. Acesso administrativo protegido no servidor.</p>
      </div>
      <button type="button" className="secondary" onClick={()=>load(false)} disabled={loading}>
        {loading ? 'Atualizando…' : '↻ Atualizar'}
      </button>
    </div>

    <div className="pjlite-admin__tabs" role="tablist" aria-label="Áreas administrativas">
      <button type="button" className={view==='overview'?'active':''} onClick={()=>setView('overview')}>▦ Resumo</button>
      <button type="button" className={view==='accounts'?'active':''} onClick={()=>setView('accounts')}>♙ Contas</button>
      <button type="button" className={view==='users'?'active':''} onClick={()=>setView('users')}>◉ Usuários</button><button type="button" className={view==='forum'?'active':''} onClick={()=>setView('forum')}>☰ Fórum e moderação</button>
    </div>

    {view==='forum'&&<CommunityForum moderation/>}
    {error && <div className="pjlite-admin__error">{error}</div>}
    {!data && loading && <div className="pjlite-admin__empty">Carregando estatísticas…</div>}

    {data && view==='overview' && <>
      <div className="pjlite-admin__cards">
        <article><span>Perfis da comunidade</span><strong>{forumStats?.profiles??'—'}</strong><small>apelidos cadastrados</small></article><article><span>Tópicos do fórum</span><strong>{forumStats?.topics??'—'}</strong><small>{forumStats?.replies??'—'} respostas</small></article><article><span>Contas cadastradas</span><strong>{overview.totalAccounts ?? 0}</strong><small>Supabase Auth</small></article>
        <article><span>Login nas últimas 24h</span><strong>{overview.signedIn24h ?? 0}</strong><small>não significa online agora</small></article>
        <article><span>Login nos últimos 7 dias</span><strong>{overview.signedIn7d ?? 0}</strong><small>contas recentes</small></article>
        <article><span>Login nos últimos 30 dias</span><strong>{overview.signedIn30d ?? 0}</strong><small>contas recentes</small></article>
        <article><span>Fichas na nuvem</span><strong>{overview.totalSheets ?? 0}</strong><small>PJ Lite Cloud</small></article>
        <article><span>Grupos</span><strong>{overview.totalGroups ?? 0}</strong><small>mesas/grupos criados</small></article>
        <article><span>Compartilhamentos</span><strong>{overview.totalShares ?? 0}</strong><small>envios registrados</small></article>
        <article className="pjlite-admin__card-achievements"><span>Contas com conquistas</span><strong>{overview.taggedAccounts ?? 0}</strong><small>{overview.totalAchievementTags ?? 0} tags liberadas</small></article>
      </div>
      <div className="pjlite-admin__note">
        <strong>Sobre “online agora”</strong>
        <span>Por enquanto o painel mostra login recente. Quando adicionarmos Presence/Realtime ao PJLite, este card poderá mostrar usuários realmente conectados naquele instante.</span>
      </div>
      <div className="pjlite-admin__note">
        <strong>Visitas do site</strong>
        <span>O painel já está preparado para receber essa métrica, mas o Web Analytics da Vercel ainda precisa ser ativado no projeto para começar a registrar visitas.</span>
      </div>
      <small className="pjlite-admin__updated">Atualizado em {dateTime(data.generatedAt)}</small>
    </>}

    {data && view==='accounts' && <>
      <div className="pjlite-admin__toolbar">
        <label>
          <span>Pesquisar conta</span>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nome, e-mail, provedor ou conquista…" />
        </label>
        <strong>{filteredUsers.length} {filteredUsers.length===1?'conta':'contas'}</strong>
      </div>
      <div className="pjlite-admin__table-wrap">
        <table className="pjlite-admin__table">
          <thead><tr><th>Conta</th><th>Conquistas</th><th>Provedor</th><th>Criada em</th><th>Confirmada</th></tr></thead>
          <tbody>
            {filteredUsers.map(user=><tr key={user.id} onClick={()=>setSelectedUserId(user.id)} className={selectedUserId===user.id?'is-selected':''}>
              <td><div className="pjlite-admin__person">{user.avatar?<img src={user.avatar} alt="" />:<span>{String(user.name||user.email||'?').charAt(0).toUpperCase()}</span>}<div><strong>{user.name}</strong><small>{user.email}</small></div></div></td>
              <td><AchievementTags user={user} compact /></td>
              <td><code>{user.provider || 'email'}</code></td>
              <td>{dateOnly(user.createdAt)}</td>
              <td>{user.emailConfirmedAt ? '✓ Sim' : '—'}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
      {selectedUser && <>
      <div className="pjlite-admin__detail">
        <div><span>Conta selecionada</span><strong>{selectedUser.name}</strong><small>{selectedUser.email}</small>{selectedUser.originalName&&<small>Nome da conta: {selectedUser.originalName}</small>}</div>
        <div><span>Último login</span><strong>{dateTime(selectedUser.lastSignInAt)}</strong><small>{activityLabel(selectedUser.activity)}</small></div>
        <div><span>Fichas</span><strong>{selectedUser.sheetCount}</strong><small>na nuvem</small></div>
        <div><span>Grupos</span><strong>{selectedUser.groupCount}</strong><small>participações</small></div>
      </div>
      <div className="pjlite-admin__achievement-panel">
        <div><span className="pjlite-admin__eyebrow">CONQUISTAS DA CONTA</span><strong>Tags liberadas</strong><small>As conquistas são vinculadas à Conta Lite e aparecem automaticamente aqui.</small></div>
        <AchievementTags user={selectedUser} />
      </div>
      </>}
    </>}

    {data && view==='users' && <>
      <div className="pjlite-admin__toolbar">
        <label>
          <span>Pesquisar usuário</span>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nome, e-mail ou conquista…" />
        </label>
        <strong>{filteredUsers.length} {filteredUsers.length===1?'usuário':'usuários'}</strong>
      </div>
      <div className="pjlite-admin__users">
        {filteredUsers.map(user=><article key={user.id}>
          <div className="pjlite-admin__person">
            {user.avatar?<img src={user.avatar} alt="" />:<span>{String(user.name||user.email||'?').charAt(0).toUpperCase()}</span>}
            <div><strong>{user.name}</strong><small>{user.email}</small><AchievementTags user={user} compact /></div>
          </div>
          <span className={'pjlite-admin__activity is-'+user.activity}>{activityLabel(user.activity)}</span>
          <div className="pjlite-admin__user-stats">
            <div><span>Último login</span><strong>{dateTime(user.lastSignInAt)}</strong></div>
            <div><span>Fichas</span><strong>{user.sheetCount}</strong></div>
            <div><span>Grupos</span><strong>{user.groupCount}</strong></div>
          </div>
        </article>)}
      </div>
    </>}
  </div>;
}
