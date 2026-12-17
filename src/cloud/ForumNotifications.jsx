import * as React from 'react';
import {getSession,onAuthStateChange} from './supabaseCloud.js';
import {listForumNotifications,unreadForumNotifications,markForumNotification,markAllForumNotifications} from './communityCloud.js';
import {navigateLite} from '../appRoutes.js';
import './community.css';
export default function ForumNotifications(){
 const [uid,U]=React.useState(''),[rows,R]=React.useState([]),[count,C]=React.useState(0),[open,O]=React.useState(false),[error,E]=React.useState('');
 React.useEffect(()=>{let live=true;getSession().then(s=>{if(live)U(s?.user?.id||'')}).catch(()=>{});const off=onAuthStateChange(s=>{if(live)U(s?.user?.id||'')});return()=>{live=false;off?.()}},[]);
 React.useEffect(()=>{let live=true;R([]);C(0);O(false);E('');if(!uid)return;const refresh=async()=>{try{const n=await unreadForumNotifications();if(live){C(n);E('')}}catch(e){if(live)E(e.message||'Notificações indisponíveis')}};refresh();const timer=setInterval(()=>{if(!document.hidden)refresh()},15000);window.addEventListener('focus',refresh);return()=>{live=false;clearInterval(timer);window.removeEventListener('focus',refresh)}},[uid]);
 const refresh=async()=>{try{const [r,n]=await Promise.all([listForumNotifications(),unreadForumNotifications()]);R(r);C(n);E('')}catch(e){E(e.message||'Não foi possível carregar notificações.')}};
 React.useEffect(()=>{if(!open||!uid)return;refresh();const timer=setInterval(refresh,15000);return()=>clearInterval(timer)},[open,uid]);
 if(!uid)return null;
 return <aside className="pc-notification-center"><button type="button" aria-expanded={open} aria-label={count+' notificações não lidas'} className="pc-bell" onClick={()=>O(v=>!v)}>🔔 Notificações {count>0&&<strong>{count>99?'99+':count}</strong>}</button>{open&&<section className="pc-notification-panel"><header><h4>Notificações</h4><button type="button" onClick={()=>O(false)}>×</button></header><button type="button" onClick={async()=>{try{await markAllForumNotifications();await refresh()}catch(e){E(e.message)}}}>Marcar todas como lidas</button>{error&&<p role="alert">{error}</p>}{!rows.length&&<p>Nenhuma atividade no fórum.</p>}{rows.map(n=><button type="button" key={n.id} className={'pc-notification-item'+(!n.read_at?' unread':'')} onClick={async()=>{try{await markForumNotification(n.id);await refresh()}catch(e){E(e.message)}O(false);navigateLite('/forum?post='+encodeURIComponent(n.topic_id))}}><strong>{n.kind==='like'?'Alguém curtiu sua publicação':'Novo comentário na sua publicação'}</strong>{n.pjlite_forum_topics?.title&&<span>{n.pjlite_forum_topics.title}</span>}<small>{new Date(n.created_at).toLocaleString('pt-BR')}</small></button>)}</section>}</aside>
}
