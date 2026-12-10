import { useEffect, useRef, useState, type FormEvent } from 'react'
import { profiles, profileById, topics, type PresetId, type Profile } from './catalog'
import { advise, openRig, readRig, saveRig, shareRig } from './rigService'

const specRows = [['cpu', 'Processor'], ['gpu', 'Graphics'], ['ram', 'Memory'], ['storage', 'Storage'], ['cooling', 'Cooling']] as const
const arrow = <span aria-hidden="true">↗</span>
const next = <span aria-hidden="true">→</span>
const imagePath = (id: PresetId) => '/images/rig-' + id + '.webp'

function Mark() {
  return <svg width="26" height="27" viewBox="0 0 35 34" aria-hidden="true"><path fill="currentColor" d="M11 2h24l-4 6H17l-3 5h14l-4 6H11L3 32H0L11 2z"/></svg>
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-art"><img src="/images/hero.webp" alt="Graphite Frameforge gaming tower with copper lighting" fetchPriority="high" /></div>
    <div className="hero-copy">
      <div className="overline"><i /> CUSTOM GAMING SYSTEMS</div>
      <h1 id="hero-title">WHAT ARE YOU<br /><em>PLAYING</em><br />TONIGHT<span>?</span></h1>
      <p>Find the hardware for the way you play. Explore three purpose-built PCs, right down to the airflow.</p>
      <a className="primary" href="#rig-lab">Tune my rig {next}</a>
    </div>
    <a className="hero-caption" href="#rig-lab"><i /> <span>Explore the chassis</span> <span aria-hidden="true">↓</span></a>
  </section>
}

const anchors = [[49, 55], [44, 31], [78, 57]] as const
function RigFigure({ profile, topic, setTopic }: { profile: Profile; topic: number; setTopic: (v: number) => void }) {
  const [loaded, setLoaded] = useState<PresetId | null>(null)
  const [failed, setFailed] = useState<PresetId | null>(null)
  return <div className="inspection">
    <div className="figure-label"><span>CHASSIS INSPECTION</span><span>SIDE VIEW</span></div>
    <div className="figure">
      <img key={profile.id} src={imagePath(profile.id)} alt={profile.name + ' tower with its side panel removed'} loading="lazy"
        onLoad={() => setLoaded(profile.id)} onError={() => setFailed(profile.id)} />
      {failed === profile.id && <span className="image-error">Cutaway unavailable. Inspect the components below.</span>}
      {loaded === profile.id && <>
        {topic === 2 && <svg className="flow-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M78 57 Q59 61 45 44 T23 28" /><path d="M23 28l7 1m-7-1 2 6" /></svg>}
        {topics.map((t,i) => <button key={t} type="button" aria-label={'Inspect ' + t.toLowerCase()} aria-pressed={topic === i} className={'hotspot ' + (i === topic ? 'selected' : '')} style={{ left: anchors[i][0] + '%', top: anchors[i][1] + '%' }} onClick={() => setTopic(i)}><span>+</span></button>)}
      </>}
    </div>
    <div className="topic-row" aria-label="Inspect a component">{topics.map((t,i) => <button key={t} type="button" aria-pressed={topic === i} onClick={() => setTopic(i)}>{t}</button>)}</div>
    <p className="detail" aria-live="polite">{profile.details[topic]}</p>
  </div>
}

function Advisor({ onSelect }: { onSelect: (id: PresetId) => void }) {
  const [question, setQuestion] = useState('')
  const [busy,setBusy] = useState(false)
  const [result,setResult] = useState<{ presetId: PresetId; reason: string; offline?: boolean } | null>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  async function submit(e: FormEvent) {
    e.preventDefault()
    const q = question.trim()
    if (!q) { field.current?.focus(); return }
    setBusy(true); setResult(null)
    try { setResult(await advise(q)) } catch {
      const presetId = /stream|broadcast|obs|record/i.test(q) ? 'stream' : /cinema|visual|texture|story|4k|single.player/i.test(q) ? 'cinematic' : 'competitive'
      setResult({ presetId, reason: profileById(presetId).description, offline: true })
    } finally { setBusy(false) }
  }
  return <section className="advisor" id="rig-advisor" aria-labelledby="advisor-title">
    <div><div className="overline"><i /> RIG ADVISER</div><h2 id="advisor-title">WHICH RIG<br /><em>FITS ME?</em></h2><p>Tell us what you play, your resolution, and whether you stream.</p></div>
    <form onSubmit={submit}><label htmlFor="question">Your gaming setup</label>
      <textarea ref={field} id="question" required maxLength={280} rows={3} value={question} placeholder="I play ranked at 1440p and stream twice a week…" onChange={e=>setQuestion(e.target.value)} />
      <button className="primary" disabled={busy}>{busy ? 'Finding your rig…' : 'Recommend a build'} {next}</button>
      <div aria-live="polite">{result && <div className="advice"><div className="micro">{result.offline ? 'BUILT-IN CATALOG MATCH · AI UNAVAILABLE' : 'RIG ADVISER RECOMMENDS'}</div><h3>{profileById(result.presetId).name}</h3><p>{result.reason}</p><a href="#rig-lab" onClick={()=>onSelect(result.presetId)}>Explore this build {next}</a></div>}</div>
    </form>
  </section>
}

export default function App() {
  const [preset,setPreset] = useState<PresetId>('competitive')
  const [previous,setPrevious] = useState<PresetId | null>(null)
  const [topic,setTopic] = useState(0)
  const [name,setName] = useState(() => readRig('competitive')?.name || '')
  const [error,setError] = useState('')
  const [shareUrl,setShareUrl] = useState('')
  const [sharing,setSharing] = useState(false)
  const [notice,setNotice] = useState('')
  const [savedVersion,setSavedVersion] = useState(0)
  const [savedLink,setSavedLink] = useState(false)
  const [nowShared,setNowShared] = useState(false)
  const nameField = useRef<HTMLInputElement>(null)
  const generation = useRef(0)
  const profile = profileById(preset)
  const saved = profiles.map(p=>readRig(p.id)).filter(r=>r !== null)
  const currentSave = saved.find(r=>r.presetId === preset)
  useEffect(()=>{
    const sync = () => setSavedVersion(n=>n+1)
    window.addEventListener('storage',sync)
    return ()=>window.removeEventListener('storage',sync)
  },[])
  useEffect(()=>{
    const sharedId = new URLSearchParams(location.search).get('rig')
    if (!sharedId) return
    const ctrl = new AbortController()
    const requestVersion = generation.current
    const timer = setTimeout(()=>ctrl.abort(), 25000)
    openRig(sharedId, ctrl.signal).then(r=>{
      if (generation.current !== requestVersion) return
      setPreset(r.presetId); setName(r.name); setNowShared(true); setNotice('Opened shared build “' + r.name + '”.')
    }).catch(()=>{if (generation.current === requestVersion) setNotice('This shared rig could not be opened. You can still explore every build.')})
      .finally(()=>clearTimeout(timer))
    return ()=>{generation.current++;ctrl.abort();clearTimeout(timer)}
  },[])
  function select(id: PresetId, savedName?: string) {
    generation.current++
    if (id !== preset) setPrevious(preset)
    setPreset(id);setName(savedName ?? readRig(id)?.name ?? '');setError('');setShareUrl('');setNowShared(false)
    setNotice('');setSavedLink(false);setSharing(false)
    const url = new URL(location.href)
    if (url.searchParams.has('rig')) { url.searchParams.delete('rig'); history.replaceState(null,'',url) }
  }
  function validatedName() {
    const trimmed = name.trim()
    if (!trimmed) { setError('Give this rig a name.');nameField.current?.focus();return null }
    return trimmed
  }
  function save(e: FormEvent) {
    e.preventDefault();const label = validatedName();if (!label) return
    try { saveRig(preset,label);setSavedVersion(n=>n+1);setError('');setSavedLink(true);setNotice('“' + label + '” saved to this device.') }
    catch { setError('Saving on this device is unavailable. Your name is still here.');setNotice('');setSavedLink(false) }
  }
  async function share() {
    const label = validatedName();if (!label) return
    const version = ++generation.current
    setSharing(true);setShareUrl('');setError('')
    try {
      const link = await shareRig(preset,label)
      if (version !== generation.current) return
      setShareUrl(link);setSavedLink(false);setNotice('Share link ready.')
    } catch { if (version === generation.current) setError('Cloud sharing is unavailable. Try again or save this build on your device.') }
    finally { if (version === generation.current) setSharing(false) }
  }
  return <>
    <a className="skip" href="#rig-lab">Skip to Rig Lab</a>
    <header className="header"><a className="wordmark" href="#top" aria-label="Frameforge home"><Mark/> FRAMEFORGE</a>
      <nav aria-label="Main"><a href="#rig-lab">Rig Lab</a><a href="#rig-advisor">Adviser</a></nav>
      <a className="saved-nav" href="#saved-rigs">Saved rigs <span>{saved.length.toString().padStart(2,'0')}</span></a>
    </header>
    <main id="top"><Hero/>
      <section className="lab" id="rig-lab" aria-labelledby="lab-title">
        <div className="section-head"><div><div className="overline"><i /> CONFIGURATOR</div><h2 id="lab-title">RIG LAB<span>.</span></h2></div><p>Choose how you play.<br/>See what goes inside.</p></div>
        <fieldset className="profiles"><legend className="sr">Play style</legend>{profiles.map(p=><label className={preset===p.id?'active':''} key={p.id}>
          <input type="radio" name="preset" value={p.id} checked={preset===p.id} onChange={()=>select(p.id)}/><span className="radio-indicator"/><div><strong>{p.name}</strong><small>{p.subtitle}</small></div></label>)}</fieldset>
        <div className="lab-grid"><RigFigure profile={profile} topic={topic} setTopic={setTopic}/><div className="build-sheet">
          <div className="micro">{nowShared ? 'SHARED BUILD' : 'BUILD SPECIFICATION'}</div><h3>{nowShared ? name : profile.name}</h3><p>{profile.description}</p>
          <dl>{specRows.map(([key,label])=><div key={key}><dt>{label}</dt><dd>{profile[key]}{previous && profileById(previous)[key]!==profile[key] && <small>Changed</small>}</dd></div>)}</dl>
          <form className="save-form" onSubmit={save} noValidate><label htmlFor="rig-name">Name your rig</label>
            <input ref={nameField} id="rig-name" value={name} maxLength={40} placeholder="e.g. Night Shift" aria-invalid={!!error && !name.trim()} aria-describedby={error ? 'rig-error' : undefined} onChange={e=>{setName(e.target.value);setError('');setShareUrl('');if(sharing){generation.current++;setSharing(false)}}}/>
            <div className="actions"><button className="primary">{currentSave ? 'Update saved rig' : 'Save rig'} {next}</button><button className="secondary" type="button" disabled={sharing} onClick={share}>{sharing ? 'Sharing…' : 'Share rig'} {arrow}</button></div>
            {error && <p role="alert" id="rig-error" className="error">{error}</p>}
            {shareUrl && <div className="share-link"><label htmlFor="share-url">Read-only share link</label><input id="share-url" readOnly value={shareUrl} onFocus={e=>e.currentTarget.select()}/><button type="button" className="text-button" onClick={async()=>{try{await navigator.clipboard.writeText(shareUrl);setNotice('Share link copied.')}catch{document.querySelector<HTMLInputElement>('#share-url')?.select();setNotice('Link selected. Copy it to share.')}}}>Copy link {arrow}</button></div>}
          </form>
        </div></div>
      </section>
      <Advisor onSelect={select}/>
      <section className="saved" id="saved-rigs" aria-labelledby="saved-title"><div className="section-head"><div><div className="overline"><i /> ON THIS DEVICE</div><h2 id="saved-title">SAVED RIGS<span>.</span></h2></div></div>
        {saved.length ? <div className="saved-list" key={savedVersion}>{saved.map(s=><div key={s.presetId}><div><small>{profileById(s.presetId).name}</small><h3>{s.name}</h3></div><a href="#rig-lab" onClick={()=>select(s.presetId,s.name)}>Open rig {arrow}</a></div>)}</div> : <p className="empty">Your saved builds will appear here. <a href="#rig-lab">Find your rig {next}</a></p>}
      </section>
    </main>
    <footer><a className="wordmark" href="#top"><Mark/> FRAMEFORGE</a><a href="#top">Back to top ↑</a></footer>
    <div className={'toast ' + (notice ? 'shown' : '')}><span role="status">{notice}</span>{notice && <>{savedLink && <a href="#saved-rigs" onClick={()=>setNotice('')}>View build</a>}<button aria-label="Dismiss notification" onClick={()=>setNotice('')}>×</button></>}</div>
  </>
}
