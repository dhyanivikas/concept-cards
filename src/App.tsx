import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, LayoutDashboard, Library, ChartNoAxesColumnIncreasing, Settings, Sparkles, Check, Lightbulb, RefreshCw, Cloud, CloudOff, LogOut, Download, Upload, X, ChevronLeft, ChevronRight, Menu, Plus, Clock3, CircleHelp, Layers, CheckCircle2, Target, WifiOff } from 'lucide-react';
import { profiles, familyCurriculum } from './curriculum';
import { assignedCourses } from './catalog';
import { useCourse } from './useCourse';
import { deriveProgress, randomSectionSession, parseBackup, courseReviews } from './progress';
import { connectCloud, logIn, logOut, type CloudState } from './cloud';
import { useReviews } from './useReviews';
import type { Card, ProfileId, Rating, ReviewEvent, SectionId, Section, Curriculum, CourseRegistration } from './types';
import MathText from './MathText';
import Graph from './Graph';

type View = 'today' | 'library' | 'progress' | 'settings' | 'study' | 'summary';
const navItems = [{ id: 'today', label: 'Today', icon: LayoutDashboard }, { id: 'library', label: 'My library', icon: Library }, { id: 'progress', label: 'My progress', icon: ChartNoAxesColumnIncreasing }, { id: 'settings', label: 'Settings', icon: Settings }] as const;

function Brand() { return <div className="brand"><span className="brand-icon"><Layers size={23} strokeWidth={1.8} /></span><span>concept<span className="brand-light">cards</span></span></div>; }

function SectionArt({ section }: { section: Section }) {
  const art = section.art;
  return <svg viewBox="0 0 150 100" aria-hidden="true" className="section-art">
    {art === 'functions' && <><rect x="15" y="29" width="42" height="42" rx="12" fill="#d3e5dc" /><path d="M27 50h18m-9-9v18" stroke="#527968" strokeWidth="2" /><path d="M66 50h20m-5-5 5 5-5 5" fill="none" stroke="#527968" strokeWidth="2" /><circle cx="116" cy="50" r="23" fill="#7ea68e" /><text x="116" y="56" textAnchor="middle" fill="white" fontSize="20" fontFamily="Georgia,serif" fontStyle="italic">f(x)</text></>}
    {art === 'equations' && <><path d="M75 24v50M45 74h60M32 36h86" stroke="#6b8aab" strokeWidth="3" strokeLinecap="round" /><path d="m32 36-17 29h34Zm86 0-17 29h34Z" fill="#b6cfe6" /><rect x="63" y="17" width="24" height="13" rx="5" fill="#87a9c9" /><text x="75" y="58" textAnchor="middle" fontSize="19" fill="#496d8e">=</text></>}
    {art === 'inequalities' && <><path d="M17 60h119" stroke="#ca9c75" strokeWidth="2" />{[30,55,80,105,130].map(x=><path key={x} d={`M${x} 54v12`} stroke="#ca9c75" strokeWidth="2" />)}<path d="M21 60h59" stroke="#bb8256" strokeWidth="5" /><circle cx="80" cy="60" r="7" fill="#f9eee3" stroke="#bb8256" strokeWidth="3" /><text x="80" y="35" textAnchor="middle" fill="#976d4c" fontSize="23" fontFamily="Georgia,serif">x &lt; 3</text></>}
    {art === 'linear' && <><path d="M31 15v66h100" fill="none" stroke="#aaa1c4" strokeWidth="2" /><path d="m36 70 84-48" stroke="#8a7ea9" strokeWidth="3" strokeLinecap="round" /><path d="M60 57h36V36" fill="none" stroke="#bdb3d3" strokeDasharray="4 3" strokeWidth="2" /><circle cx="60" cy="57" r="4" fill="#8a7ea9" /><circle cx="96" cy="36" r="4" fill="#8a7ea9" /></>}
    {!art && <><rect x="34" y="20" width="82" height="60" rx="8" fill="#dce9df" /><path d="M49 37h52M49 49h44M49 61h35" stroke="#6f9579" strokeWidth="3" strokeLinecap="round" /></>}
  </svg>;
}

export default function App({ curriculum = familyCurriculum }: { curriculum?: Curriculum } = {}) {
  const [cloud, setCloud] = useState<CloudState>({ mode: 'loading' });
  const [profileId, setProfileId] = useState<ProfileId>('adrit');
  const [view, setView] = useState<View>('today');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [sessionSize, setSessionSize] = useState(8);
  const [sessionSection, setSessionSection] = useState<SectionId>('A');
  const [queue, setQueue] = useState<Card[]>([]);
  const [cursor, setCursor] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [hint, setHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [session, setSession] = useState<ReviewEvent[]>([]);
  const [message, setMessage] = useState('');
  const [menu, setMenu] = useState(false);
  const [updateReady, setUpdateReady] = useState<ServiceWorkerRegistration>();
  const fileInput = useRef<HTMLInputElement>(null);
  const clickGuard = useRef(false);
  const reviews = useReviews(cloud, profileId);
  const profile = profiles.find(p => p.id === profileId)!;
  const availableCourses = assignedCourses(profileId, curriculum);
  const registration = availableCourses.find(c => c.manifest.id === selectedCourseId) || availableCourses[0];
  const course = registration?.manifest;
  const content = useCourse(registration);
  const library = content.cards;
  const sections = course?.sections || [];
  const skills = course?.skills || {};
  const currentReviews = useMemo(() => courseReviews(reviews.events, library), [reviews.events, library]);
  const progress = useMemo(() => deriveProgress(currentReviews), [currentReviews]);
  const waitingForCourse = Boolean(course) && content.status !== 'ready';
  const now = Date.now();
  const reviewedCount = library.filter(c => progress[c.id]).length;
  const due = library.filter(c => progress[c.id]?.dueAt <= now).length;
  const confidenceCount = library.filter(c => progress[c.id]?.streak > 0).length;
  const allowedProfiles = cloud.mode === 'ready' && cloud.membership?.role === 'learner'
    ? profiles.filter(p => p.id === cloud.membership?.profileId) : profiles;
  const isPreview = cloud.mode !== 'ready';

  useEffect(() => {
    let mounted = true; let disconnect: (() => void) | undefined;
    connectCloud(state => { if (mounted) setCloud(state); }).then(stop => { if (mounted) disconnect = stop; else stop(); });
    return () => { mounted = false; disconnect?.(); };
  }, []);
  useEffect(() => {
    if (cloud.mode === 'ready' && cloud.membership?.role === 'learner' && cloud.membership.profileId) {
      setProfileId(cloud.membership.profileId); setView('today'); setSession([]);
    }
  }, [cloud.mode, cloud.user?.uid]);
  useEffect(() => {
    const handler = (event: Event) => setUpdateReady((event as CustomEvent).detail);
    window.addEventListener('concept-update', handler);
    return () => window.removeEventListener('concept-update', handler);
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const heading = document.querySelector<HTMLElement>('main h1'); heading?.focus({ preventScroll: true });
  }, [view, cursor, content.status, course?.id]);
  useEffect(() => { if (!message) return; const timer = setTimeout(() => setMessage(''), 8500); return () => clearTimeout(timer); }, [message]);

  function go(next: View) { setView(next); setMenu(false); }
  function changeProfile(id: ProfileId) { if (!allowedProfiles.some(p => p.id === id)) return; setProfileId(id); setSelectedCourseId(''); setView('today'); setMenu(false); setSession([]); }
  function changeCourse(id: string) {
    if (!availableCourses.some(c => c.manifest.id === id)) return;
    setSelectedCourseId(id); setQueue([]); setSession([]); setCursor(0); setRevealed(false); setHint(false); setHintUsed(false); go('library');
  }
  function start(section: SectionId) {
    if (!course || content.status !== 'ready') return;
    const next = randomSectionSession(library, course.id, section, sessionSize);
    if (next.length < 5) { setMessage('This section needs at least five problems before a review can start.'); return; }
    setSessionSection(section); setQueue(next); setCursor(0); setRevealed(false); setHint(false); setHintUsed(false); setSession([]); clickGuard.current = false; go('study');
  }
  function rate(rating: Rating) {
    if (view !== 'study' || !revealed || clickGuard.current || queue[cursor]?.courseId !== course?.id) return;
    clickGuard.current = true;
    const event: ReviewEvent = { id: crypto.randomUUID(), cardId: queue[cursor].id, reviewedAt: Date.now(), rating, usedHint: hintUsed };
    reviews.add([event]); setSession(previous => [...previous, event]);
    if (cursor + 1 === queue.length) go('summary');
    else { setCursor(cursor + 1); setRevealed(false); setHint(false); setHintUsed(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    setTimeout(() => { clickGuard.current = false; }, 300);
  }
  async function signIn() {
    try { await logIn(cloud); }
    catch { setMessage('Sign-in did not finish. Please allow the sign-in window and try again.'); }
  }
  async function signOut() {
    if (reviews.pending) { setMessage('Some reviews are still waiting to sync. Reconnect and wait for “Saved to cloud” before signing out.'); return; }
    try { await logOut(cloud); go('today'); } catch { setMessage('Could not sign out. Please try again.'); }
  }
  function backup() {
    const blob = new Blob([JSON.stringify({ version: 1, profileId, exportedAt: new Date().toISOString(), events: reviews.events }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `concept-cards-${profileId}-progress.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function restore(file?: File) {
    if (!file) return;
    if (file.size > 25_000_000) { setMessage('This file is too large for a progress backup.'); return; }
    try { const events = parseBackup(await file.text(), profileId); reviews.add(events); setMessage(`Restored ${events.length} reviews. Existing reviews were preserved.`); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'The backup could not be read.'); }
    if (fileInput.current) fileInput.current.value = '';
  }

  const card = queue[cursor];
  const pageLabel = view === 'study' ? 'A little focused practice' : view === 'summary' ? 'Session complete' : navItems.find(n => n.id === view)?.label || 'Today';

  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    {menu && <button className="menu-backdrop" aria-label="Close navigation" onClick={() => setMenu(false)} />}
    <aside className={`sidebar ${menu ? 'open' : ''}`} aria-label="Main navigation">
      <Brand />
      <p className="sidebar-caption">A LITTLE EVERY DAY</p>
      <nav>{navItems.map(item => <button key={item.id} className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => go(item.id)} aria-current={view === item.id ? 'page' : undefined}><item.icon size={19} /><span>{item.label}</span></button>)}</nav>
      <div className="sidebar-note"><BookOpen size={22} /><p>Understanding grows<br />one idea at a time.</p></div>
      <div className="learner-switch"><span className="overline">YOUR WORKSPACE</span>{allowedProfiles.map(p => <button key={p.id} onClick={() => changeProfile(p.id)} className={`learner-option ${profileId === p.id ? 'selected' : ''}`} aria-pressed={profileId === p.id}><span className={`avatar ${p.color}`}>{p.initial}</span><span><strong>{p.name}</strong><small>{assignedCourses(p.id, curriculum).length === 1 ? assignedCourses(p.id, curriculum)[0].manifest.title : assignedCourses(p.id, curriculum).length ? `${assignedCourses(p.id, curriculum).length} courses` : 'A library ready to grow'}</small></span>{profileId === p.id && <Check size={17} />}</button>)}</div>
      <div className="sidebar-footer">Made for curious minds.</div>
    </aside>

    <div className="workspace">
      <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMenu(true)}><Menu size={22} /></button><span className="breadcrumb">{profile.name}’s workspace <ChevronRight size={14} /> <strong>{pageLabel}</strong></span></div><div className="topbar-right"><span className={`sync-status ${reviews.failure ? 'warning' : ''}`} title={reviews.status}>{reviews.online ? <Cloud size={15} /> : <CloudOff size={15} />}<span>{reviews.status}</span></span>{cloud.mode === 'signed-out' && <button className="button small primary" onClick={signIn}>Sign in</button>}<span className={`avatar small ${profile.color}`} aria-label={`Current learner: ${profile.name}`}>{profile.initial}</span></div></header>

      <main id="main-content" tabIndex={-1}>
        {isPreview && <div className={`notice ${cloud.mode === 'error' ? 'notice-warning' : ''}`}><CircleHelp size={17} /><span>{cloud.mode === 'preview' ? 'You’re exploring a local preview. Cloud sign-in is not connected yet.' : cloud.mode === 'signed-out' ? 'Sign in with your Google account to keep your reviews in sync across devices. Preview reviews stay on this device.' : cloud.mode === 'not-enrolled' ? 'Your Google account is signed in but has not been added to this family. Ask a parent to finish your access.' : cloud.mode === 'error' ? cloud.error : 'Checking your sign-in and progress…'}</span>{cloud.mode === 'not-enrolled' && <button className="text-button" onClick={signOut}>Sign out</button>}</div>}
        {reviews.storageFailure && <div className="notice notice-warning">This browser cannot save a local backup. Keep this page open until reviews reach the cloud, or export a backup before closing it.</div>}
        {cloud.mode === 'ready' && cloud.error && <div className="notice notice-warning">{cloud.error}</div>}
        {reviews.failure && <div className="notice notice-warning"><WifiOff size={18} /><span>Your recent reviews are saved on this device and still need to reach the cloud.</span><button className="text-button" onClick={reviews.retry}>Retry sync</button></div>}
        {updateReady && view !== 'study' && <div className="notice"><Sparkles size={17} /><span>A fresh version is ready. Your saved reviews will stay with you.</span><button className="text-button" onClick={() => updateReady.waiting?.postMessage('SKIP_WAITING')}>Update app</button></div>}

        {['today','library','progress'].includes(view) && availableCourses.length > 1 && <CoursePicker courses={availableCourses} currentId={course?.id || ''} onChange={changeCourse} />}
        {['today','library','progress'].includes(view) && waitingForCourse && <section className="panel course-loading" role="status"><h1>{content.status === 'error' ? 'Let’s try opening this course again.' : `Opening ${course?.title}…`}</h1><p>{content.status === 'error' ? 'The course could not be loaded. Connect to the internet and try again.' : 'Getting your problem bank ready.'}</p>{content.status === 'error' && <button className="button secondary" onClick={content.retry}>Retry course</button>}</section>}
        {view === 'today' && !waitingForCourse && <>
          <div className="page-heading"><div><span className="overline">YOUR DAILY DOSE OF UNDERSTANDING</span><h1 tabIndex={-1}>Good to see you, {profile.name}<span className="heading-dot">.</span></h1><p>A few minutes to reconnect with what you know.</p></div><span className="course-pill"><BookOpen size={16} />{course ? `${course.subjectTitle} · ${course.title}` : 'Your learning library'}</span></div>
          {library.length ? <>
            <section className="hero"><div className="hero-content"><span className="hero-tag"><Sparkles size={15} /> SMALL SESSION, BIG CONNECTIONS</span><h2>A little review.<br /><em>A deeper understanding.</em></h2><p>{due ? `${due} ideas are ready for another look. Let’s make the connections a little stronger.` : 'Use what you know in a few simple problems. Each section brings a freshly shuffled mix.'}</p><div className="hero-actions"><button className="button primary light" onClick={() => go('library')}><BookOpen size={18} />Choose a section</button><span><Clock3 size={15} />5–8 simple problems per session</span></div></div><div className="hero-art" aria-hidden="true"><div className="floating-card card-back"><span>CONNECT THE IDEAS</span><svg viewBox="0 0 180 100"><path d="M20 80V15M20 80h145" fill="none" stroke="#9aafa6" strokeWidth="1.5" /><path d="m30 72 112-50" fill="none" stroke="#467565" strokeWidth="3" /><circle cx="75" cy="52" r="5" fill="#467565" /><path d="M75 52h40V34" fill="none" stroke="#9aafa6" strokeDasharray="4 4" /></svg></div><div className="floating-card card-front"><span>A QUESTION WORTH ASKING</span><strong>What changes?<br />What stays the same?</strong><div className="mini-equation">Small steps. Clear thinking.</div><div className="mini-footer"><Lightbulb size={15} /> Think it through.</div></div><span className="hero-spark">✳</span></div></section>
            <section className="stats-row" aria-label="Your progress"><div><span className="stat-icon"><Target size={20} /></span><span><strong>{due}</strong><small>Ready to revisit</small></span></div><div><span className="stat-icon blue"><Layers size={20} /></span><span><strong>{reviewedCount}<em> / {library.length}</em></strong><small>Ideas explored</small></span></div><div><span className="stat-icon purple"><CheckCircle2 size={20} /></span><span><strong>{confidenceCount}</strong><small>Confident without a hint</small></span></div></section>
            <div className="section-heading"><div><h2>Your learning path</h2><p>Pick a section. Make a connection.</p></div><button className="text-button" onClick={() => go('library')}>Explore the library <ChevronRight size={16} /></button></div>
            <div className="deck-grid">{sections.map(section => {
              const sectionCards = library.filter(c => c.section === section.id); const count = sectionCards.filter(c => progress[c.id]).length;
              return <button className={`deck-card ${section.color}`} key={section.id} aria-label={`Review section ${section.id}: ${section.title}`} onClick={() => start(section.id)}><div className="deck-art"><span className="section-badge">{section.id}</span><SectionArt section={section} /></div><div className="deck-body"><span className="overline">{course?.title.toUpperCase()} · SECTION {section.id}</span><h3>{section.title}</h3><p>{section.description}</p><div className="deck-meta"><span>{sectionCards.length} problems · {Math.min(sessionSize, sectionCards.length)} per session</span><span><Clock3 size={13} />{section.minutes}</span></div><div className="progress-track"><span style={{ width: `${count / sectionCards.length * 100}%` }} /></div><small>{count ? `${count} of ${sectionCards.length} ideas explored` : 'A fresh set of ideas to explore'}</small></div></button>;
            })}</div>
            <div className="gentle-note"><Lightbulb size={18} /><p><strong>A small problem, a useful connection.</strong> Try it first, then reveal the answer and a short explanation. Ask for a hint only when you need one.</p></div>
          </> : <EmptyLibrary name={profile.name} />}
        </>}

        {view === 'library' && !waitingForCourse && <>
          <div className="page-heading"><div><span className="overline">SMALL PROBLEMS, FRESH CONNECTIONS</span><h1 tabIndex={-1}>Choose a section</h1><p>{course ? `${course.subjectTitle} · ${course.title} · ${course.level}. ` : ''}Simple problems, randomly selected and shuffled within each section.</p></div><span className="course-pill">{library.length} problems</span></div>
          {!library.length ? <EmptyLibrary name={profile.name} /> : <>
            <div className="library-toolbar"><label>Problems per session <select aria-label="Problems per session" value={sessionSize} onChange={e => setSessionSize(Number(e.target.value))}>{[5,6,7,8].map(n => <option key={n} value={n}>{n} problems</option>)}</select></label><span className="muted">A fresh mix every round. No repeated problem within a session.</span></div>
            <div className="skill-list">{sections.map(section => {
              const items = library.filter(c => c.section === section.id); const explored = items.filter(c => progress[c.id]).length;
              return <div className="skill-row" key={section.id}><span className={`skill-code ${section.color}`}>{section.id}</span><div className="skill-info"><h2>{section.title}</h2><span>{items.length} problems · {explored} explored</span></div><button className="button secondary small" aria-label={`Review section ${section.id}: ${section.title}`} onClick={() => start(section.id)}>Start {Math.min(sessionSize, items.length)}-problem review <ChevronRight size={15} /></button></div>;
            })}</div>
          </>}
        </>}

        {view === 'study' && card && <div className="study-wrap">
          <div className="study-top"><button className="text-button" onClick={() => go('today')}><ChevronLeft size={17} />Save and leave</button><span>Problem {cursor + 1} of {queue.length}</span></div><div className="progress-track session-track"><span style={{ width: `${cursor / queue.length * 100}%` }} /></div>
          <div className="study-context"><span className="course-pill">{course?.title}</span><span>Section {card.section} · {sections.find(s => s.id === card.section)?.title}</span></div>
          <article className="study-card" key={card.id}>
            <div className="card-label"><span><Sparkles size={15} />Quick practice</span><span>TRY, THEN REVEAL</span></div>
            <h1 tabIndex={-1}>Quick problem</h1><div className="card-prompt"><MathText text={card.prompt} /></div>
            {card.graph && card.graphOnFront && <Graph spec={card.graph} />}
            {!revealed && <p className="think-note">Try the problem in your head or on paper. Reveal the answer when you’re ready.</p>}
            {hint && <div className="hint-box"><Lightbulb size={19} /><div><strong>A small nudge</strong><p><MathText text={card.hint} /></p></div></div>}
            {!revealed ? <div className="reveal-actions"><button className="button secondary" onClick={() => { if (!hint) setHintUsed(true); setHint(!hint); }} aria-expanded={hint}><Lightbulb size={17} />{hint ? 'Hide hint' : 'I’d like a hint'}</button><button className="button primary" onClick={() => setRevealed(true)}>Reveal answer</button></div> : <div className="explanation" aria-live="polite"><div className="answer-heading"><CheckCircle2 size={20} /><h2>Answer & why</h2></div><div className="answer"><MathText text={card.answer} /></div><p><MathText text={card.explanation} /></p>{card.graph && !card.graphOnFront && <Graph spec={card.graph} />}<div className="takeaway"><Lightbulb size={18} /><span><strong>{skills[card.skill]?.title}:</strong> <MathText text={card.takeaway} /></span></div></div>}
          </article>
          {revealed && <section className="confidence-panel"><h2>How did that go?</h2><p>Your check-in records what felt clear and what needs another look.{hintUsed && ' You used a hint, so this check-in will suggest an earlier review.'}</p><div className="rating-buttons"><button onClick={() => rate('again')}><RefreshCw size={20} /><strong>Let’s revisit</strong><small>I need another look</small></button><button onClick={() => rate('unsure')}><Lightbulb size={20} /><strong>Nearly there</strong><small>The idea is taking shape</small></button><button onClick={() => rate('confident')}><CheckCircle2 size={20} /><strong>I’ve got this</strong><small>I can explain why</small></button></div></section>}
          <p className="study-footer"><Cloud size={14} />{reviews.status} · Confidence is a self-check, not a test score.</p>
        </div>}

        {view === 'summary' && <div className="summary"><div className="summary-mark"><Check size={35} /></div><span className="overline">A LITTLE MORE CONNECTED</span><h1 tabIndex={-1}>That’s a good bit of thinking.</h1><p>You worked through {session.length} simple problems. Every connection counts.</p><div className="summary-stats"><div><strong>{session.filter(e => e.rating === 'confident' && !e.usedHint).length}</strong><span>Confident, unassisted</span></div><div><strong>{session.filter(e => e.rating !== 'confident' || e.usedHint).length}</strong><span>Worth another look</span></div></div><p className="sync-summary"><Cloud size={17} />{reviews.status}</p><div className="summary-actions"><button className="button primary" onClick={() => go('today')}>Back to today</button><button className="button secondary" onClick={() => start(sessionSection)}>Another shuffled round</button></div></div>}

        {view === 'progress' && !waitingForCourse && <>
          <div className="page-heading"><div><span className="overline">LOOK HOW YOUR IDEAS CONNECT</span><h1 tabIndex={-1}>Your progress</h1><p>Small, honest check-ins help guide your next review.</p></div></div>
          <div className="progress-overview"><div><Layers size={24} /><strong>{reviewedCount}</strong><span>Different ideas explored</span></div><div><CheckCircle2 size={24} /><strong>{confidenceCount}</strong><span>Confident without a hint</span></div><div><RefreshCw size={24} /><strong>{currentReviews.length}</strong><span>Review check-ins in this course</span></div></div>
          {!library.length ? <EmptyLibrary name={profile.name} /> : <section className="panel"><h2>{course?.title || 'Your learning'}, one section at a time</h2>{sections.map(section => {
            const items = library.filter(c => c.section === section.id); const explored = items.filter(c => progress[c.id]).length;
            return <div className="progress-section" key={section.id}><div><strong>{section.id}. {section.title}</strong><span>{explored} of {items.length} ideas explored</span></div><div className="progress-track"><span style={{ width: `${explored / items.length * 100}%` }} /></div><button className="text-button" onClick={() => start(section.id)}>Review</button></div>;
          })}<p className="muted">These are your own confidence check-ins, not an IXL score or an assessment of mastery. Hints help you learn; unassisted explanations help you check understanding.</p></section>}
          <section className="panel"><h2>How revisiting works</h2><p>Check-ins suggest another look after about 10 minutes for “Let’s revisit,” one day for “Nearly there” or hinted answers, and gradually longer intervals for confident, unassisted answers. These dates are reminders; each section session uses a fresh random mix across its topics.</p><p className="muted">You can always study any section, even before it is due. Reviews made offline reach your other devices after reconnecting.</p></section>
        </>}

        {view === 'settings' && <>
          <div className="page-heading"><div><span className="overline">MAKE ROOM FOR LEARNING</span><h1 tabIndex={-1}>Your study space</h1><p>Your account, progress, and a little peace of mind.</p></div></div>
          <section className="panel"><h2><Cloud size={21} /> Your account & sync</h2><p>{cloud.mode === 'ready' ? `You’re signed in. ${profile.name}’s confirmed progress is available on devices signed in to this account.` : cloud.mode === 'preview' ? 'This preview works on this device. Google sign-in and cross-device progress become available when the family cloud project is connected.' : cloud.mode === 'not-enrolled' ? 'You are signed in. A parent needs to add your account to the family before cloud reviews are available.' : 'Sign in with your own Google account to sync your progress.'}</p><div className="settings-status"><Cloud size={17} />{reviews.status}</div>{cloud.mode === 'signed-out' && <button className="button primary" onClick={signIn}>Continue with Google</button>}{cloud.user && <button className="button secondary" onClick={signOut}><LogOut size={17} />Sign out</button>}{cloud.mode === 'not-enrolled' && cloud.user && <details className="access-details"><summary>Show my account ID for family setup</summary><code>{cloud.user.uid}</code></details>}</section>
          <section className="panel"><h2><Download size={21} /> A backup, just in case</h2><p>Export {profile.name}’s review history, or restore a backup for this learner. Restoring keeps existing reviews and adds any missing ones.</p><div className="settings-actions"><button className="button secondary" onClick={backup}><Download size={17} />Export progress</button><button className="button secondary" onClick={() => fileInput.current?.click()}><Upload size={17} />Restore progress</button><input ref={fileInput} className="sr-only" type="file" accept="application/json,.json" onChange={e => restore(e.target.files?.[0])} aria-label="Choose a progress backup" /></div></section>
          <section className="panel"><h2><Plus size={21} /> Keep learning close</h2><p>Use your browser’s “Install app” or “Add to Home Screen” option, where available. Open a course online once to download its problem bank on this device.</p><p className="muted">Downloaded cards can be reviewed offline. Keep your device connected until the status reads “Saved to cloud” when you want to continue elsewhere.</p></section>
          <section className="panel"><h2><BookOpen size={21} /> About this library</h2><p>Original revision content organized by subject, course and section. Concept Cards is an independent family learning project, and is not affiliated with IXL. Learning content and the app are public; enrolled learners’ cloud progress is access-controlled.</p><p className="muted">Version 0.3 · {availableCourses.length} assigned {availableCourses.length === 1 ? 'course' : 'courses'}{course ? ` · ${course.title}: ${course.problemCount} problems` : ''}. Your saved reviews follow your Google account.</p></section>
        </>}
        <footer className="page-footer"><span>Small steps. Clear thinking.</span><span>Concept Cards · Family learning</span></footer>
      </main>
    </div>
    <nav className="mobile-bottom-nav" aria-label="Quick navigation">{navItems.map(item => <button key={item.id} className={view === item.id ? 'active' : ''} onClick={() => go(item.id)} aria-current={view === item.id ? 'page' : undefined}><item.icon size={20} /><span>{item.id === 'library' ? 'Library' : item.id === 'progress' ? 'Progress' : item.label}</span></button>)}</nav>
    {message && <div className="toast" role="status"><span>{message}</span><button className="icon-button" aria-label="Dismiss message" onClick={() => setMessage('')}><X size={18} /></button></div>}
  </div>;
}

function EmptyLibrary({ name }: { name: string }) {
  return <section className="empty-library"><div><BookOpen size={35} /></div><h2>A new chapter for {name}</h2><p>Your workspace is ready. Your first subjects and revision cards will appear here when they are added.</p><span className="course-pill">Room to grow, one idea at a time</span></section>;
}

function CoursePicker({ courses, currentId, onChange }: { courses: CourseRegistration[]; currentId: string; onChange: (id: string) => void }) {
  const subjects = [...new Map(courses.map(c => [c.manifest.subjectId, c.manifest.subjectTitle])).entries()];
  return <div className="library-toolbar course-picker"><label>Choose a course<select aria-label="Choose a course" value={currentId} onChange={event => onChange(event.target.value)}>{subjects.map(([id,title]) => <optgroup label={title} key={id}>{courses.filter(c => c.manifest.subjectId === id).map(c => <option key={c.manifest.id} value={c.manifest.id}>{c.manifest.title} · {c.manifest.level}</option>)}</optgroup>)}</select></label></div>;
}
