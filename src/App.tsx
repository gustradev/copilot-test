import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { translate } from './i18n'
import type { Language, MessageKey } from './i18n'

type Role = 'resident' | 'pecalang' | 'coordinator' | 'villageAdmin' | 'banjarAdmin' | 'visitor' | 'superAdmin'
type Page = 'home' | 'reports' | 'patrol' | 'sos' | 'notifications' | 'more' | 'card' | 'contribution' | 'directory' | 'events' | 'areas' | 'members' | 'analytics' | 'settings' | 'help' | 'announcements' | 'admin'
type Report = { id: string; category: string; description: string; location: string; status: 'sent' | 'review' | 'resolved'; note: string }
type Demo = { role: Role | null; reports: Report[]; patrol: boolean; checkpoints: number; patrolNotes: string[]; patrolHistory: string[]; sos: string | null; paid: boolean; attending: boolean; read: boolean; announcements: string[] }

const initial: Demo = { role: null, reports: [], patrol: false, checkpoints: 0, patrolNotes: [], patrolHistory: [], sos: null, paid: false, attending: false, read: false, announcements: [] }
const roles: Role[] = ['resident', 'pecalang', 'coordinator', 'villageAdmin', 'banjarAdmin', 'visitor', 'superAdmin']
const operational: Role[] = ['pecalang', 'coordinator']
const managers: Role[] = ['coordinator', 'villageAdmin', 'banjarAdmin', 'superAdmin']
const storageKey = 'pecalang-demo-v1'
const languageKey = 'pecalang-language'
const modules: { page: Page; label: MessageKey; desc: MessageKey; icon: string; roles?: Role[] }[] = [
  { page: 'reports', label: 'reports', desc: 'reportsDesc', icon: 'file' },
  { page: 'patrol', label: 'patrol', desc: 'patrolDesc', icon: 'route', roles: [...operational, 'villageAdmin', 'banjarAdmin', 'superAdmin'] },
  { page: 'card', label: 'card', desc: 'cardDesc', icon: 'card' },
  { page: 'contribution', label: 'contribution', desc: 'contributionDesc', icon: 'wallet', roles: ['resident', 'villageAdmin', 'banjarAdmin', 'superAdmin'] },
  { page: 'directory', label: 'directory', desc: 'directoryDesc', icon: 'shop' },
  { page: 'events', label: 'events', desc: 'eventsDesc', icon: 'calendar' },
  { page: 'announcements', label: 'announcements', desc: 'community', icon: 'megaphone' },
  { page: 'areas', label: 'areas', desc: 'areasDesc', icon: 'pin', roles: managers },
  { page: 'members', label: 'members', desc: 'membersDesc', icon: 'users', roles: managers },
  { page: 'analytics', label: 'analytics', desc: 'analyticsDesc', icon: 'chart', roles: managers },
  { page: 'admin', label: 'admin', desc: 'adminDesc', icon: 'shield', roles: ['superAdmin'] },
  { page: 'help', label: 'help', desc: 'helpDesc', icon: 'help' },
  { page: 'settings', label: 'profile', desc: 'settings', icon: 'user' },
]
const icons: Record<string, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
  file: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h5M9 12h6M9 16h6" /></>,
  route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-2 7-2 9h16c0-2-2-2-2-9M10 20h4" /></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
  shield: <><path d="M12 3 20 6v5c0 5-3 8-8 10-5-2-8-5-8-10V6z" /><path d="M12 8v5M12 16h.01" /></>,
  card: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8" cy="11" r="2" /><path d="M5 16c1-2 5-2 6 0M14 10h4M14 14h4" /></>,
  wallet: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 9V7a3 3 0 0 1 3-3h12M16 12h5v4h-5a2 2 0 0 1 0-4" /></>,
  shop: <><path d="M4 10v10h16V10M3 10l2-6h14l2 6M8 20v-6h8v6" /></>,
  calendar: <><rect x="4" y="6" width="16" height="15" rx="2" /><path d="M8 3v6M16 3v6M4 11h16" /></>,
  megaphone: <><path d="m4 10 13-5v12L4 13zM7 14l2 6h3l-2-6M20 9v4" /></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" /></>,
  chart: <><path d="M4 20h16M6 17v-5M12 17V6M18 17V9" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3M12 17h.01" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  arrow: <path d="m9 18 6-6-6-6" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
}
function Icon({ name, size = 22 }: { name: string; size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg> }
function loadDemo(): Demo { try { const data = localStorage.getItem(storageKey); return data ? { ...initial, ...JSON.parse(data) } : initial } catch { return initial } }
function loadLanguage(): Language { const value = localStorage.getItem(languageKey); return value === 'en' || value === 'ban' ? value : 'id' }
function currentPage(): Page { const value = location.hash.slice(1) as Page; return ['home', 'sos', 'notifications', 'more', ...modules.map(m => m.page)].includes(value) ? value : 'home' }

function App() {
  const [demo, setDemo] = useState<Demo>(loadDemo)
  const [language, setLanguage] = useState<Language>(loadLanguage)
  const [page, setPage] = useState<Page>(currentPage)
  const [offline, setOffline] = useState(!navigator.onLine)
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')
  const [dialog, setDialog] = useState<{ title: string; text: string; action: () => void } | null>(null)
  const [sosStep, setSosStep] = useState(0)
  const [concern, setConcern] = useState<MessageKey>('unsafe')
  const [description, setDescription] = useState('')
  const [place, setPlace] = useState('')
  const [code, setCode] = useState('')
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('')
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const [showReportForm, setShowReportForm] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('transfer')
  const t = (key: MessageKey) => translate(language, key)
  const update = (patch: Partial<Demo>) => setDemo(previous => ({ ...previous, ...patch }))
  const go = (next: Page) => { location.hash = next; setPage(next); setSearch(''); setSelectedReport(null); setShowReportForm(false) }
  const flash = (text: string) => { setNotice(text); window.setTimeout(() => setNotice(''), 3500) }
  const ask = (title: string, text: string, action: () => void) => setDialog({ title, text, action })
  const role = demo.role
  const permitted = (item: typeof modules[number]) => !item.roles || !!role && item.roles.includes(role)
  const available = modules.filter(permitted)
  const restricted = modules.find(item => item.page === page && !permitted(item))
  const isManager = !!role && managers.includes(role)
  const isPatrol = !!role && operational.includes(role)
  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(demo)) }, [demo])
  useEffect(() => { localStorage.setItem(languageKey, language); document.documentElement.lang = language }, [language])
  useEffect(() => {
    const hash = () => setPage(currentPage())
    const online = () => setOffline(!navigator.onLine)
    window.addEventListener('hashchange', hash); window.addEventListener('online', online); window.addEventListener('offline', online)
    return () => { window.removeEventListener('hashchange', hash); window.removeEventListener('online', online); window.removeEventListener('offline', online) }
  }, [])
  const languageSelect = <label className="language"><span className="sr-only">{t('language')}</span><select value={language} onChange={event => setLanguage(event.target.value as Language)} aria-label={t('language')}><option value="id">Bahasa Indonesia</option><option value="en">English</option><option value="ban">Basa Bali</option></select></label>
  const roleSelect = <label className="field">{t('chooseRole')}<select value={role || 'resident'} onChange={event => update({ role: event.target.value as Role })}>{roles.map(r => <option value={r} key={r}>{t(r)}</option>)}</select></label>
  const brand = <div className="brand"><img src="/brand/pecalang-logo.png" alt="" /><div><strong>Pecalang<span>.com</span></strong><small>{t('tagline')}</small></div></div>
  const moduleButton = (item: typeof modules[number]) => <button className="module-row" key={item.page} onClick={() => go(item.page)}><span className="module-icon"><Icon name={item.icon} /></span><span className="module-copy"><strong>{t(item.label)}</strong><small>{t(item.desc)}</small></span><Icon name="arrow" size={18} /></button>
  const heading = (titleText: string, subtitle?: string) => <div className="page-heading"><div><h1>{titleText}</h1>{subtitle && <p>{subtitle}</p>}</div></div>
  const report = demo.reports.find(item => item.id === selectedReport)
  const submitReport = (event: FormEvent) => { event.preventDefault(); const id = `RPT-${Date.now().toString().slice(-6)}`; update({ reports: [{ id, category: concern, description, location: place, status: 'sent', note: '' }, ...demo.reports] }); setDescription(''); setPlace(''); setShowReportForm(false); setSelectedReport(id); flash(t('success')) }
  const today = new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'id-ID', { dateStyle: 'medium' }).format(new Date())
  const money = new Intl.NumberFormat(language === 'en' ? 'en-US' : 'id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(50000)

  if (!role) return <div className="welcome"><header>{brand}{languageSelect}</header><main className="welcome-main"><div className="welcome-art"><img src="/brand/pecalang-logo.png" alt="Pecalang.com" /></div><div className="welcome-copy"><span className="eyebrow">{t('demo')}</span><h1>{t('welcome')}</h1><p>{t('intro')}</p><div className="welcome-promise">{t('promise')}</div><label className="field">{t('chooseRole')}<select id="welcome-role" defaultValue="resident">{roles.map(r => <option value={r} key={r}>{t(r)}</option>)}</select></label><button className="primary full" onClick={() => { const selected = (document.getElementById('welcome-role') as HTMLSelectElement).value as Role; update({ role: selected }); go('home') }}>{t('enter')} <span>→</span></button><p className="fine-print"><Icon name="shield" size={16} /> {t('demoNotice')}</p></div></main></div>

  let content: ReactNode
  if (restricted) content = <div className="panel">{t('accessDenied')}</div>
  else switch (page) {
    case 'home':
      content = <>{heading(`${t('greeting')},`, t('today'))}<div className="home-top"><div><span className="eyebrow">{t('fictional')}</span><h2>{t('welcomeBack')}</h2><p>{t(role)} · Banjar Sari</p></div><div className="avatar">{t(role).slice(0, 1)}</div></div><div className="searchbox"><Icon name="search" size={20} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder={t('search')} aria-label={t('search')} /></div>{search ? <div className="panel module-list">{available.filter(item => `${t(item.label)} ${t(item.desc)}`.toLowerCase().includes(search.toLowerCase())).map(moduleButton)}</div> : <><div className="section-title"><h2>{t('quick')}</h2><button className="text-button" onClick={() => go('more')}>{t('viewAll')} →</button></div><div className="quick-grid">{available.filter(item => ['reports', isPatrol ? 'patrol' : 'card', 'contribution', 'events'].includes(item.page)).slice(0, 4).map(item => <button key={item.page} onClick={() => go(item.page)}><span className="quick-icon"><Icon name={item.icon} /></span><strong>{t(item.label)}</strong></button>)}</div><button className="sos-banner" onClick={() => go('sos')}><span className="sos-symbol"><Icon name="shield" size={27} /></span><span><strong>{t('sos')}</strong><small>{t('sosWarning')}</small></span><Icon name="arrow" /></button><div className="section-title"><h2>{t('community')}</h2><button className="text-button" onClick={() => go('announcements')}>{t('viewAll')} →</button></div><div className="announcement-card"><span className="badge">{t('announcements')}</span><h3>{t('safety')}</h3><p>{t('safetyText')}</p><small>Banjar Sari · {today}</small></div></>}</>
      break
    case 'more':
      content = <>{heading(t('explore'), t('exploreText'))}<div className="searchbox"><Icon name="search" size={20} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder={t('search')} aria-label={t('search')} /></div><div className="panel module-list">{available.filter(item => `${t(item.label)} ${t(item.desc)}`.toLowerCase().includes(search.toLowerCase())).map(moduleButton)}</div></>
      break
    case 'reports':
      content = <>{heading(t('reports'), t('reportsDesc'))}{report ? <div className="panel stack"><button className="text-button align-left" onClick={() => setSelectedReport(null)}>← {t('back')}</button><span className="badge">{t(report.status)}</span><h2>{report.id}</h2><p>{report.description}</p><p>{t('location')}: {report.location}</p><h3>{t('timeline')}</h3><p>● {t('sent')} → {t(report.status)}</p>{report.note && <p>{t('note')}: {report.note}</p>}{isManager && <><label className="field">{t('addNote')}<input value={note} onChange={event => setNote(event.target.value)} /></label><button className="secondary" onClick={() => { update({ reports: demo.reports.map(r => r.id === report.id ? { ...r, note } : r) }); setNote(''); flash(t('success')) }}>{t('save')}</button><label className="field">{t('changeStatus')}<select value={report.status} onChange={event => update({ reports: demo.reports.map(r => r.id === report.id ? { ...r, status: event.target.value as Report['status'] } : r) })}><option value="sent">{t('sent')}</option><option value="review">{t('review')}</option><option value="resolved">{t('resolved')}</option></select></label></>}</div> : showReportForm ? <form className="panel stack" onSubmit={submitReport}><label className="field">{t('category')}<select value={concern} onChange={event => setConcern(event.target.value as MessageKey)}>{(['unsafe', 'disturbance', 'assistance', 'emergency', 'other'] as MessageKey[]).map(k => <option key={k} value={k}>{t(k)}</option>)}</select></label><label className="field">{t('description')}<textarea required value={description} onChange={event => setDescription(event.target.value)} /></label><label className="field">{t('location')}<input required value={place} onChange={event => setPlace(event.target.value)} /></label><button className="primary">{t('submit')}</button><button type="button" className="secondary" onClick={() => setShowReportForm(false)}>{t('cancel')}</button></form> : <><button className="primary" onClick={() => setShowReportForm(true)}>+ {t('reportNew')}</button><div className="section-title"><h2>{t('history')}</h2></div><div className="panel module-list">{demo.reports.length ? demo.reports.map(r => <button className="module-row" key={r.id} onClick={() => setSelectedReport(r.id)}><span className="module-icon"><Icon name="file" /></span><span className="module-copy"><strong>{r.id} · {t(r.category as MessageKey)}</strong><small>{r.description}</small></span><span className="badge">{t(r.status)}</span></button>) : <p className="empty">{t('noItems')}</p>}</div></>}</>
      break
    case 'sos':
      content = <>{heading(t('sosTitle'))}<div className="warning"><Icon name="shield" /> <strong>{t('sosWarning')}</strong></div>{demo.sos ? <div className="panel stack"><span className="badge">{t('requestCreated')}</span><h2>{demo.sos}</h2><h3>{t('timeline')}</h3><p>● {t('sent')} · {today}</p><p>{t('responder')}: Made Sari · Banjar Sari</p><p>{t('guide')}</p><button className="secondary" onClick={() => ask(t('cancelRequest'), t('cancelRequestConfirm'), () => { update({ sos: null }); setSosStep(0) })}>{t('cancelRequest')}</button></div> : sosStep === 0 ? <div className="panel stack"><p>{t('sosIntro')}</p><label className="field">{t('concern')}<select value={concern} onChange={event => setConcern(event.target.value as MessageKey)}>{(['unsafe', 'disturbance', 'assistance', 'emergency', 'other'] as MessageKey[]).map(k => <option key={k} value={k}>{t(k)}</option>)}</select></label><label className="field">{t('description')}<textarea value={description} onChange={event => setDescription(event.target.value)} /></label><label className="check"><input type="checkbox" /> {t('shareLocation')}</label><button className="danger" onClick={() => setSosStep(1)}>{t('continue')}</button><p className="fine-print">{t('guide')}</p></div> : <div className="panel stack"><h2>{t('sosConfirm')}</h2><p>{t('sosConfirmText')}</p><p>{t(concern)}</p><button className="danger" onClick={() => { update({ sos: `SOS-${Date.now().toString().slice(-6)}` }); setDescription('') }}>{t('activate')}</button><button className="secondary" onClick={() => setSosStep(0)}>{t('back')}</button></div>}</>
      break
    case 'patrol':
      content = <>{heading(t('patrol'), t('patrolDesc'))}<div className="panel stack"><div className="split"><div><span className="badge">{t(demo.patrol ? 'active' : 'inactive')}</span><h2>Banjar Sari</h2><p>{t('fictional')} · {today}</p></div><span className="module-icon large"><Icon name="route" size={30} /></span></div>{isPatrol && <button className={demo.patrol ? 'secondary' : 'primary'} onClick={() => demo.patrol ? ask(t('endPatrol'), t('endPatrol') + '?', () => { update({ patrol: false, patrolHistory: [today, ...demo.patrolHistory] }); flash(t('patrolEnded')) }) : update({ patrol: true, checkpoints: 0 })}>{t(demo.patrol ? 'endPatrol' : 'startPatrol')}</button>}</div><div className="section-title"><h2>{t('checkpoint')}</h2><span>{demo.checkpoints}/3</span></div><div className="panel stack">{['Bale Banjar', 'Pura Desa', 'Pasar Sari'].map((point, index) => <div className="list-line" key={point}><span>◉ &nbsp; {point}</span><span className="badge">{t(index < demo.checkpoints ? 'verified' : 'missed')}</span></div>)}{demo.patrol && isPatrol && <><label className="field">{t('code')}<input value={code} onChange={event => setCode(event.target.value)} /></label><button className="secondary" disabled={demo.checkpoints >= 3} onClick={() => { if (code.trim().toUpperCase() !== 'BALI') { flash(t('checkpointError')); return } update({ checkpoints: Math.min(3, demo.checkpoints + 1) }); setCode(''); flash(t('verified')) }}>{t('verify')}</button><label className="field">{t('note')}<input value={note} onChange={event => setNote(event.target.value)} /></label><button className="secondary" onClick={() => { if (note.trim()) { update({ patrolNotes: [note, ...demo.patrolNotes] }); setNote('') } }}>{t('add')}</button></>}</div><div className="section-title"><h2>{t('history')}</h2></div><div className="panel"><p>{demo.patrolHistory.join(' · ') || t('noItems')}</p>{demo.patrolNotes.map((n, i) => <p key={i}>• {n}</p>)}</div></>
      break
    case 'notifications':
      content = <>{heading(t('notifications'), t('demoNotice'))}<div className="panel stack"><div className="split"><span className="badge">{t(demo.read ? 'read' : 'unread')}</span><small>{today}</small></div><h2>{t('safety')}</h2><p>{t('safetyText')}</p><button className="secondary" onClick={() => update({ read: !demo.read })}>{demo.read ? t('unread') : t('markRead')}</button></div></>
      break
    case 'announcements':
      content = <>{heading(t('announcements'), t('fictional'))}{isManager && <form className="panel stack" onSubmit={event => { event.preventDefault(); update({ announcements: [title, ...demo.announcements] }); setTitle(''); flash(t('success')) }}><label className="field">{t('announcementTitle')}<input required value={title} onChange={event => setTitle(event.target.value)} /></label><button className="primary">{t('publish')}</button></form>}<div className="announcement-card"><span className="badge">{t('announcements')}</span><h3>{t('safety')}</h3><p>{t('safetyText')}</p></div>{demo.announcements.map((a, i) => <div className="panel" key={i}><h3>{a}</h3><small>{today} · {t('fictional')}</small></div>)}</>
      break
    case 'card':
      content = <>{heading(t('card'), t('cardDesc'))}<div className="digital-card"><div className="split"><strong>Pecalang.com</strong><Icon name="shield" size={30} /></div><small>{t('cardNotice')}</small><h2>Made Sari</h2><p>{t(role)} · Banjar Sari</p><div className="qr" aria-label={t('cardNotice')} /><small>DEMO · 2028</small></div><p>{t('privacyText')}</p></>
      break
    case 'contribution':
      content = <>{heading(t('contribution'), t('contributionDesc'))}<div className="warning">{t('noPayment')}</div><div className="panel stack"><span className="badge">{t(demo.paid ? 'paid' : 'sent')}</span><h2>{money}</h2><p>Banjar Sari · {today}</p><label className="field">{t('paymentMethod')}<select value={paymentMethod} onChange={event => setPaymentMethod(event.target.value)}><option value="transfer">{t('mockTransfer')}</option><option value="wallet">{t('mockWallet')}</option></select></label><button className="primary" disabled={demo.paid} onClick={() => ask(t('pay'), t('noPayment'), () => { update({ paid: true }); flash(t('paid')) })}>{t(demo.paid ? 'paid' : 'pay')}</button></div></>
      break
    case 'events':
      content = <>{heading(t('events'), t('eventsDesc'))}<div className="panel stack"><span className="badge">{t('fictional')}</span><h2>Gotong Royong Banjar Sari</h2><p>Banjar Sari · {today}</p><p>{t('demoNotice')}</p><button className="secondary" onClick={() => update({ attending: !demo.attending })}>{t(demo.attending ? 'attending' : 'rsvp')}</button></div></>
      break
    case 'directory':
      content = <>{heading(t('directory'), t('directoryDesc'))}<div className="searchbox"><Icon name="search" /><input value={search} onChange={event => setSearch(event.target.value)} placeholder={t('search')} aria-label={t('search')} /></div><div className="panel module-list">{['Warung Sari', 'Kriya Banjar', 'Kopi Desa'].filter(x => x.toLowerCase().includes(search.toLowerCase())).map(name => <div className="module-row" key={name}><span className="module-icon"><Icon name="shop" /></span><span className="module-copy"><strong>{name}</strong><small>Banjar Sari · {t('fictional')}</small></span></div>)}</div></>
      break
    case 'areas':
    case 'members':
    case 'analytics':
    case 'admin': {
      const entries = page === 'areas' ? ['Desa Adat Sari', 'Banjar Sari', 'Banjar Kerta'] : page === 'members' ? ['Made Sari', 'Wayan Kerta', 'Komang Sari'] : page === 'analytics' ? [`${t('reports')} · ${demo.reports.length}`, `${t('checkpoint')} · ${demo.checkpoints}/3`, `${t('history')} · ${demo.patrolHistory.length}`] : roles.map(r => t(r))
      const item = modules.find(m => m.page === page)!
      content = <>{heading(t(item.label), t(item.desc))}<div className="panel module-list">{entries.map(entry => <div className="module-row" key={entry}><span className="module-icon"><Icon name={item.icon} /></span><span className="module-copy"><strong>{entry}</strong><small>{t('fictional')}</small></span></div>)}</div></>
      break
    }
    case 'settings':
      content = <>{heading(t('profile'), t('demoNotice'))}<div className="panel stack"><div className="split"><div><h2>Made Sari</h2><p>{t(role)} · Banjar Sari</p></div><span className="avatar">M</span></div>{roleSelect}<label className="field">{t('language')}{languageSelect}</label><h3>{t('privacy')}</h3><p>{t('privacyText')}</p><button className="secondary" onClick={() => ask(t('reset'), t('resetConfirm'), () => { setDemo({ ...initial, role }); go('home'); flash(t('success')) })}>{t('reset')}</button><button className="secondary" onClick={() => { update({ role: null }); go('home') }}>{t('logout')}</button></div></>
      break
    case 'help':
      content = <>{heading(t('help'), t('helpDesc'))}<div className="panel stack"><h2>{t('sos')}</h2><p>{t('guide')}</p><h2>{t('install')}</h2><p>{t('installHelp')}</p><h2>{t('privacy')}</h2><p>{t('privacyText')}</p></div></>
      break
  }
  const nav: { page: Page; label: MessageKey; icon: string }[] = [{ page: 'home', label: 'home', icon: 'home' }, { page: isPatrol ? 'patrol' : 'reports', label: isPatrol ? 'patrol' : 'reports', icon: isPatrol ? 'route' : 'file' }, { page: 'sos', label: 'sos', icon: 'shield' }, { page: 'notifications', label: 'messages', icon: 'bell' }, { page: 'more', label: 'more', icon: 'grid' }]
  return <div className="app"><aside className="sidebar">{brand}<nav aria-label={t('explore')}>{nav.map(n => <button className={page === n.page ? 'active' : ''} key={n.page} onClick={() => go(n.page)}><Icon name={n.icon} />{t(n.label)}</button>)}</nav><div className="side-bottom"><span className="badge">{t('demo')}</span><p>{t('demoNotice')}</p></div></aside><div className="app-body"><header className="topbar"><div className="mobile-brand">{brand}</div><span className="desktop-context">{t('tagline')}</span><div className="top-actions">{languageSelect}<button className="icon-button" aria-label={t('notifications')} onClick={() => go('notifications')}><Icon name="bell" /></button><button className="avatar small" aria-label={t('profile')} onClick={() => go('settings')}>M</button></div></header>{offline && <div className="offline">{t('offline')}</div>}<main className="content">{content}<div className="footer-note">{t('demoNotice')}</div></main></div><nav className="bottom-nav" aria-label={t('explore')}>{nav.map(n => <button className={`${page === n.page ? 'active' : ''} ${n.page === 'sos' ? 'nav-sos' : ''}`} key={n.page} onClick={() => go(n.page)}><span><Icon name={n.icon} /></span><small>{t(n.label)}</small></button>)}</nav>{notice && <div className="toast" role="status">{notice}</div>}{dialog && <div className="modal-backdrop" onClick={() => setDialog(null)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={event => event.stopPropagation()}><h2 id="dialog-title">{dialog.title}</h2><p>{dialog.text}</p><div className="modal-actions"><button className="secondary" onClick={() => setDialog(null)}>{t('cancel')}</button><button className="primary" onClick={() => { dialog.action(); setDialog(null) }}>{t('confirm')}</button></div></div></div>}</div>
}

export default App
