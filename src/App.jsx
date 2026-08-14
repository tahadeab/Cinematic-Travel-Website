/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaArrowRight as ArrowRight,
  FaBars as Menu,
  FaCalendarAlt as Calendar,
  FaPlane as Plane,
  FaShareAlt as Share,
  FaBookmark as Bookmark,
  FaCheck as Check,
  FaHeart as Heart,
  FaMapPin as MapPin,
  FaSearch as Search,
  FaStar as Star,
  FaTimes as X,
  FaMagic as Sparkles,
  FaGlobeEurope as Globe2,
} from 'react-icons/fa'
import { GiCompass } from 'react-icons/gi'
import './App.css'

const destinations = [
  {
    id: 'kyoto',
    country: 'Japan',
    city: 'Kyoto',
    region: 'East Asia',
    tag: 'Culture & calm',
    description: 'Lantern-lit lanes, quiet temples, and seasonal rituals made for slow travel.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=85',
    rating: '4.9',
    duration: '7–10 days',
    bestFor: 'Culture',
    accent: '#d9a78f',
    highlights: ['Philosopher’s Path', 'Fushimi Inari', 'Arashiyama bamboo grove'],
  },
  {
    id: 'lisbon',
    country: 'Portugal',
    city: 'Lisbon',
    region: 'Western Europe',
    tag: 'Sun & soul',
    description: 'A bright, easygoing city of tiled façades, ocean air, and late-night fado.',
    image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd81?auto=format&fit=crop&w=1600&q=85',
    rating: '4.8',
    duration: '4–6 days',
    bestFor: 'City breaks',
    accent: '#e7b866',
    highlights: ['Alfama at sunrise', 'Tram 28', 'Belém waterfront'],
  },
  {
    id: 'amalfi',
    country: 'Italy',
    city: 'Amalfi Coast',
    region: 'Southern Europe',
    tag: 'Coastline dreaming',
    description: 'Cliffside villages, lemon-scented mornings, and blue-hour swims in the Mediterranean.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=85',
    rating: '4.9',
    duration: '5–8 days',
    bestFor: 'Coastal escapes',
    accent: '#9bbec2',
    highlights: ['Path of the Gods', 'Ravello gardens', 'Positano by boat'],
  },
  {
    id: 'marrakech',
    country: 'Morocco',
    city: 'Marrakech',
    region: 'North Africa',
    tag: 'Colour & craft',
    description: 'A sensory maze of spice markets, riad courtyards, and warm desert horizons.',
    image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=85',
    rating: '4.7',
    duration: '4–7 days',
    bestFor: 'Design lovers',
    accent: '#d68c68',
    highlights: ['Jemaa el-Fnaa', 'Majorelle Garden', 'Agafay sunset'],
  },
  {
    id: 'patagonia',
    country: 'Chile',
    city: 'Patagonia',
    region: 'South America',
    tag: 'Wild & wide',
    description: 'Glacial lakes, granite peaks, and the kind of silence that resets your compass.',
    image: 'https://images.unsplash.com/photo-1478827536114-da961b7c9e2a?auto=format&fit=crop&w=1600&q=85',
    rating: '4.9',
    duration: '10–14 days',
    bestFor: 'Adventure',
    accent: '#9fb5a2',
    highlights: ['Torres del Paine', 'Grey Glacier', 'W Trek'],
  },
  {
    id: 'iceland',
    country: 'Iceland',
    city: 'South Coast',
    region: 'Northern Europe',
    tag: 'Elemental beauty',
    description: 'Black-sand beaches, mossy lava fields, and waterfalls carved by ancient ice.',
    image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=1600&q=85',
    rating: '4.8',
    duration: '6–9 days',
    bestFor: 'Road trips',
    accent: '#a6c3d0',
    highlights: ['Skógafoss', 'Reynisfjara beach', 'Jökulsárlón lagoon'],
  },
]

const filters = ['All journeys', 'Culture', 'City breaks', 'Coastal escapes', 'Adventure', 'Road trips']

function App() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All journeys')
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('northstar-saved') || '[]'))
  const [selected, setSelected] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [builderOpen, setBuilderOpen] = useState(false)
  const [builderStep, setBuilderStep] = useState(1)
  const [builderSubmitted, setBuilderSubmitted] = useState(false)
  const [shareStatus, setShareStatus] = useState('')
  const [tripPlan, setTripPlan] = useState({ destination: 'Kyoto', travelStyle: 'Culture', duration: '7–10 days', travellers: '2', date: '' })

  useEffect(() => {
    localStorage.setItem('northstar-saved', JSON.stringify(saved))
  }, [saved])

  const filteredDestinations = useMemo(() => destinations.filter((destination) => {
    const matchesQuery = `${destination.city} ${destination.country} ${destination.region} ${destination.tag}`.toLowerCase().includes(query.toLowerCase())
    const matchesFilter = activeFilter === 'All journeys' || destination.bestFor === activeFilter
    return matchesQuery && matchesFilter
  }), [activeFilter, query])

  const toggleSaved = (id) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])

  const submitNewsletter = (event) => {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  const openBuilder = () => {
    setBuilderSubmitted(false)
    setBuilderStep(1)
    setBuilderOpen(true)
  }

  const updateTripPlan = (field, value) => setTripPlan((current) => ({ ...current, [field]: value }))

  const shareDestination = async (destination) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${destination.id}`
    const shareData = { title: `${destination.city} — Northstar Travel`, text: destination.description, url: shareUrl }
    try {
      if (navigator.share) await navigator.share(shareData)
      else {
        await navigator.clipboard.writeText(shareUrl)
        setShareStatus('Link copied')
        window.setTimeout(() => setShareStatus(''), 2200)
      }
    } catch {
      setShareStatus('Share cancelled')
      window.setTimeout(() => setShareStatus(''), 2200)
    }
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Northstar home"><span className="brand-mark"><GiCompass /></span><span>NORTHSTAR<span className="brand-dot">.</span></span></a>
        <nav className={mobileOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#journal" onClick={() => setMobileOpen(false)}>Journal</a>
          <a href="#destinations" onClick={() => setMobileOpen(false)}>Destinations</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>Our approach</a>
        </nav>
        <div className="header-actions">
          <button className="saved-pill" onClick={() => setQuery(saved.length ? destinations.find((item) => item.id === saved[0])?.city || '' : '')} aria-label={`You saved ${saved.length} journeys`}><Bookmark /> <span>{saved.length} saved</span></button>
          <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero" id="journal">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-content page-width">
            <p className="eyebrow light"><Sparkles /> The world, more intentionally</p>
            <h1>Go somewhere<br /><em>that stays with you.</em></h1>
            <p className="hero-copy">Thoughtful guides for the curious traveller. Find places with a pulse, plan with confidence, and leave room for the unexpected.</p>
            <button className="primary-button" onClick={openBuilder}>Build my trip <Plane /></button>
          </div>
          <div className="hero-footer page-width"><span>Scroll to discover</span><span className="scroll-line" /><span>01 / 06</span></div>
        </section>

        <section className="intro-section page-width" id="about">
          <div className="section-kicker">A better way to wander <span /></div>
          <div className="intro-grid"><h2>Less checklist.<br /><span>More feeling.</span></h2><div><p className="lead">Northstar is a curated starting point for trips worth remembering. We look beyond the landmark list to find the neighbourhood bakery, the unhurried train, and the view you didn’t know to look for.</p><a className="text-link" href="#destinations">Read our philosophy <ArrowRight /></a></div></div>
          <div className="stats-row"><div><strong>42</strong><span>field-tested guides</span></div><div><strong>18</strong><span>countries & counting</span></div><div><strong>100%</strong><span>independent recommendations</span></div></div>
        </section>

        <section className="collection-section" id="destinations">
          <div className="page-width">
            <div className="section-heading"><div><div className="section-kicker">The collection <span /></div><h2>Where next?</h2></div><p>Start with a feeling, not a destination. Every guide is designed to help you travel deeper, at your own pace.</p></div>
            <div className="toolbar"><div className="filter-list" role="tablist" aria-label="Filter destinations">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? 'filter active' : 'filter'} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div><label className="search-field"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search places..." aria-label="Search destinations" /></label></div>
            <div className="destination-grid">{filteredDestinations.map((destination, index) => <DestinationCard key={destination.id} destination={destination} index={index} saved={saved.includes(destination.id)} onSave={() => toggleSaved(destination.id)} onOpen={() => setSelected(destination)} onShare={() => shareDestination(destination)} />)}</div>
            {!filteredDestinations.length && <div className="empty-state"><Globe2 /><h3>No journeys found</h3><p>Try another place or reset your filters.</p><button className="text-link" onClick={() => { setQuery(''); setActiveFilter('All journeys') }}>Reset discovery <ArrowRight /></button></div>}
          </div>
        </section>

        <section className="manifesto page-width"><div className="manifesto-image" /><div className="manifesto-copy"><p className="eyebrow">Travel is a practice</p><h2>Be present<br /><em>somewhere new.</em></h2><p>We believe the best journeys change your attention before they change your location. Take the scenic route. Stay for one more song. Let the place lead.</p><a className="outline-button" href="#destinations">Find your next feeling <ArrowRight /></a></div></section>

        <section className="trip-builder-section page-width" id="plan">
          <div className="builder-intro"><p className="eyebrow">Your trip, your way</p><h2>Build a journey<br /><em>around you.</em></h2><p>Tell us what sounds good and we’ll shape a considered starting point in under a minute. No commitment, just a clearer next step.</p><button className="outline-button" onClick={openBuilder}>Start planning <ArrowRight /></button></div>
          <div className="builder-preview"><div className="builder-preview-top"><span><Plane /> Northstar trip builder</span><span>01 — 04</span></div><div className="builder-preview-card"><div><span className="preview-label">Starting with</span><strong>{tripPlan.destination}</strong></div><div><span className="preview-label">The feeling</span><strong>{tripPlan.travelStyle}</strong></div><div><span className="preview-label">Time to wander</span><strong>{tripPlan.duration}</strong></div><button onClick={openBuilder} aria-label="Open trip builder"><ArrowRight /></button></div><div className="builder-progress"><span /><span /><span /><span /></div></div>
        </section>

        <section className="newsletter page-width"><div><p className="eyebrow">The Sunday Dispatch</p><h2>A little wonder,<br /><em>in your inbox.</em></h2></div><div><p>One considered destination, one practical idea, and one reason to look up. No noise, just a monthly nudge to go well.</p>{subscribed ? <div className="success-message"><Check /> You’re on the list. Welcome to Northstar.</div> : <form className="newsletter-form" onSubmit={submitNewsletter}><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" aria-label="Email address" /><button type="submit">Subscribe <ArrowRight /></button></form>}</div></section>
      </main>

      <footer className="site-footer page-width"><a className="brand" href="#top"><span className="brand-mark"><GiCompass /></span><span>NORTHSTAR<span className="brand-dot">.</span></span></a><p>Travel slowly. Notice everything.</p><div><a href="#destinations">Explore</a><a href="#plan">Plan a trip</a><a href="mailto:hello@northstar.travel">Contact</a></div><small>© 2026 Northstar Travel Co.</small></footer>

      {shareStatus && <div className="share-toast" role="status"><Check /> {shareStatus}</div>}
      <AnimatePresence>{builderOpen && <TripBuilderModal step={builderStep} setStep={setBuilderStep} plan={tripPlan} updatePlan={updateTripPlan} submitted={builderSubmitted} onSubmit={() => setBuilderSubmitted(true)} onClose={() => setBuilderOpen(false)} />}</AnimatePresence>
      <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.article className="destination-modal" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} onClick={(event) => event.stopPropagation()}><button className="close-button" onClick={() => setSelected(null)} aria-label="Close destination details"><X /></button><img src={selected.image} alt={`${selected.city}, ${selected.country}`} /><div className="modal-content"><p className="eyebrow">{selected.country} · {selected.region}</p><h2>{selected.city}</h2><p>{selected.description}</p><div className="modal-meta"><span><Star /> {selected.rating} traveller rating</span><span><MapPin /> {selected.duration}</span></div><h3>Don’t miss</h3><ul>{selected.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="modal-actions"><button className="primary-button" onClick={() => toggleSaved(selected.id)}>{saved.includes(selected.id) ? <><Check /> Saved to your journeys</> : <><Bookmark /> Save this journey</>}</button><button className="share-modal-button" onClick={() => shareDestination(selected)}><Share /> Share</button><div className="share-links" aria-label="Share destination on social media"><a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${selected.city} — Northstar Travel`)}&url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer" aria-label="Share on X">X</a><a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook">f</a><a href={`https://wa.me/?text=${encodeURIComponent(`${selected.city} — ${selected.description} ${window.location.href}`)}`} target="_blank" rel="noreferrer" aria-label="Share on WhatsApp">wa</a></div></div></div></motion.article></motion.div>}</AnimatePresence>
    </div>
  )
}

function TripBuilderModal({ step, setStep, plan, updatePlan, submitted, onSubmit, onClose }) {
  const choices = {
    destination: ['Kyoto', 'Lisbon', 'Amalfi Coast', 'Marrakech', 'Patagonia', 'South Coast'],
    travelStyle: ['Culture', 'City breaks', 'Coastal escapes', 'Adventure', 'Road trips'],
    duration: ['4–6 days', '7–10 days', '10–14 days'],
  }
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.section className="builder-modal" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} aria-labelledby="builder-title"><button className="close-button" onClick={onClose} aria-label="Close trip builder"><X /></button>{submitted ? <div className="builder-success"><span className="success-icon"><Check /></span><p className="eyebrow">Request received</p><h2>Your next chapter<br /><em>starts here.</em></h2><p>We’ve shaped a {plan.duration} {plan.travelStyle.toLowerCase()} journey to {plan.destination} for {plan.travellers} traveller{plan.travellers === '1' ? '' : 's'}.</p><button className="primary-button" onClick={onClose}>Back to Northstar <ArrowRight /></button></div> : <><div className="builder-modal-header"><p className="eyebrow">Northstar trip builder</p><span>0{step} / 04</span></div><h2 id="builder-title">{step === 1 ? 'Where are you drawn to?' : step === 2 ? 'What should it feel like?' : step === 3 ? 'How long can you stay?' : 'When should we begin?'}</h2><p className="builder-question">A few thoughtful choices are all we need to create your starting point.</p><div className="builder-options">{step === 1 && choices.destination.map((choice) => <button key={choice} className={plan.destination === choice ? 'builder-choice selected' : 'builder-choice'} onClick={() => updatePlan('destination', choice)}><MapPin />{choice}</button>)}{step === 2 && choices.travelStyle.map((choice) => <button key={choice} className={plan.travelStyle === choice ? 'builder-choice selected' : 'builder-choice'} onClick={() => updatePlan('travelStyle', choice)}>{choice}</button>)}{step === 3 && <>{choices.duration.map((choice) => <button key={choice} className={plan.duration === choice ? 'builder-choice selected' : 'builder-choice'} onClick={() => updatePlan('duration', choice)}>{choice}</button>)}<label className="builder-field"><span>Travellers</span><select value={plan.travellers} onChange={(event) => updatePlan('travellers', event.target.value)}>{['1','2','3','4','5+'].map((number) => <option key={number}>{number}</option>)}</select></label></>}{step === 4 && <label className="builder-date-field"><Calendar /><span><strong>Preferred departure</strong><input type="date" value={plan.date} onChange={(event) => updatePlan('date', event.target.value)} /></span></label>}</div><div className="builder-modal-footer">{step > 1 ? <button className="text-link" onClick={() => setStep(step - 1)}>Back</button> : <span />}{step < 4 ? <button className="primary-button" onClick={() => setStep(step + 1)}>Continue <ArrowRight /></button> : <button className="primary-button" onClick={onSubmit}>Create my trip <Check /></button>}</div></>}</motion.section></motion.div>
}

function DestinationCard({ destination, index, saved, onSave, onOpen, onShare }) {
  return <motion.article className="destination-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: index * 0.06 }}>
    <button className="card-image-button" onClick={onOpen} aria-label={`View ${destination.city} details`}><img src={destination.image} alt={`${destination.city}, ${destination.country}`} /><span className="card-number">0{index + 1}</span><span className="view-label">View guide <ArrowRight /></span></button>
    <div className="card-info"><div><p className="card-country">{destination.country} <span>·</span> {destination.region}</p><h3>{destination.city}</h3></div><button className={saved ? 'save-button saved' : 'save-button'} onClick={onSave} aria-label={saved ? `Remove ${destination.city} from saved` : `Save ${destination.city}`}><Heart /></button></div><p className="card-description">{destination.description}</p><div className="card-tags"><span>{destination.tag}</span><span>{destination.duration}</span><button className="share-button" onClick={onShare} aria-label={`Share ${destination.city}`}><Share /></button></div>
  </motion.article>
}

export default App
