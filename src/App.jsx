import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import FaultyTerminal from './components/reactbits/FaultyTerminal';
import FlexCarousel from './components/reactbits/FlexCarousel';
import SpecularButton from './components/reactbits/SpecularButton';
import OptionWheel from './components/reactbits/OptionWheel';
import FolderFloat from './components/reactbits/FolderFloat';
import TiltedCard from './components/reactbits/TiltedCard';
import {
  HeroScrollStage,
  ParallaxFrame,
  ScrollProgressHairline,
  ScrollRevealBlock,
  ScrollSectionBar,
  ScrollTickerBand,
} from './components/ScrollChoreography';
import {
  AI_COMMERCE_PILLARS,
  ARCHIVE_WORKS,
  CERTIFICATIONS,
  DOSSIER_ITEMS,
  EXPERIENCE,
  FLEX_SHOWCASE_ITEMS,
  INDEX_SECTIONS,
  NEWS_5W1H,
  PROFILE,
  RIDDLEBUSH_APPS,
  TICKER_ITEMS,
} from './data/portfolioData';

const FILTERS = ['ALL', 'MUSIC & APPAREL', 'DIGITAL & GLITCH', 'ZINES & STICKERS', 'BRANDING'];

export default function App() {
  const [filter, setFilter] = useState('ALL');
  const [modalItem, setModalItem] = useState(null);
  const [useVariant, setUseVariant] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeTocIndex, setActiveTocIndex] = useState(0);
  const [copied, setCopied] = useState('');
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 720 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const visibleWorks =
    filter === 'ALL' ? ARCHIVE_WORKS : ARCHIVE_WORKS.filter((item) => item.category === filter);

  const activeShowcase = FLEX_SHOWCASE_ITEMS[activeSlideIndex] || FLEX_SHOWCASE_ITEMS[0];
  const activeSection = INDEX_SECTIONS[activeTocIndex] || INDEX_SECTIONS[0];

  const openModal = (item) => {
    setUseVariant(false);
    setModalItem(item);
  };

  useEffect(() => {
    if (!modalItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalItem]);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback state still shows confirmation
    }
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDossierSelect = (value) => {
    if (value === 'cv') {
      window.open('./cv.html', '_blank', 'noopener,noreferrer');
      return;
    }
    scrollTo(value);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressHairline />

      {/* TOP BAR */}
      <header className="top-nav">
        <div className="wrap top-nav-inner">
          <a href="#cover" className="rf-oval-wrap" aria-label="Portfolio Home">
            <span className="rf-oval">RF</span>
            <span className="brand-label-text">PORTFOLIO</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#showcase">Showcase</a>
            <a href="#apps">AI Apps</a>
            <a href="#contents">Index</a>
            <a href="#campaigns">Campaigns</a>
            <a href="#connectspeople">connects.people</a>
            <a href="#archive">Archive</a>
            <a href="#system">System</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="top-nav-actions">
            <a href="./cv.html" target="_blank" rel="noopener noreferrer" className="btn">
              English CV ↗
            </a>
            <a href="#contact" className="btn btn--vermilion">
              Let's Talk
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 00 · CLEAN HERO WITH FAULTYTERMINAL BACKGROUND */}
        <section id="cover" className="cover-band">
          <div className="cover-terminal-bg">
            <FaultyTerminal
              tint="#FE3B1F"
              glyphs="blocks"
              scale={1.3}
              digitSize={1.35}
              timeScale={0.28}
              brightness={0.6}
              glow={0.45}
              persistence={0.5}
              mouseReact
              mouseStrength={0.35}
              mouseGlow={0.85}
              scanlineIntensity={0.28}
              glitchAmount={0.85}
              flickerAmount={0.65}
              curvature={0.08}
              vignette={0.42}
              clickEffect="glitch"
              pageLoadAnimation={false}
              dpr={isMobile ? 1 : undefined}
            />
          </div>
          <div className="cover-scrim" aria-hidden="true" />

          <HeroScrollStage className="wrap cover-foreground">
            <div>
              <div className="cover-hero-kicker">
                <span>SELECTED WORKS &amp; DIGITAL ARCHIVE</span>
                <span>00</span>
              </div>

              <motion.h1
                className="cover-hero-title"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                PORTFOLIO<span className="accent-dot">.</span>
              </motion.h1>
            </div>

            <motion.div
              className="cover-footer-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <p className="cover-byline">
                  Curated by {PROFILE.name} — Visual Design, AI Content &amp; Commerce Media
                </p>
                <p className="cover-subnote">
                  {PROFILE.university} · Open for Account Manager — AI Commerce &amp; Creative Roles.
                </p>
              </div>

              <div className="cover-actions">
                <SpecularButton
                  size="md"
                  radius={2}
                  tint="#fe3b1f"
                  tintOpacity={0.92}
                  textColor="#ffffff"
                  lineColor="#ffffff"
                  baseColor="#fe3b1f"
                  intensity={1}
                  idleIntensity={0.45}
                  className="specular-brutal"
                  onClick={() => scrollTo('showcase')}
                >
                  Explore Showcase ↓
                </SpecularButton>
                <SpecularButton
                  size="md"
                  radius={2}
                  tint="#ffffff"
                  tintOpacity={0.06}
                  blur={8}
                  textColor="#f5f5f5"
                  lineColor="#fe3b1f"
                  baseColor="#525252"
                  intensity={1}
                  idleIntensity={0.35}
                  className="specular-brutal"
                  onClick={() => scrollTo('archive')}
                >
                  Graphic Archive ({ARCHIVE_WORKS.length})
                </SpecularButton>
              </div>
            </motion.div>
          </HeroScrollStage>
        </section>

        {/* SCROLL-LINKED TICKER STRIP */}
        <ScrollTickerBand items={TICKER_ITEMS} dark />

        {/* 01 · INTERACTIVE SELECTED WORKS REEL (FLEXCAROUSEL) */}
        <section id="showcase" className="band band--dark">
          <div className="wrap">
            <ScrollSectionBar title="1.0 SELECTED WORKS REEL — PSD &amp; ZINE SHOWCASE" num="01" />

            <ScrollRevealBlock>
              <div className="ed-intro">
                <h2>FEATURED VISUAL DIRECTIONS.</h2>
                <p>
                  Apparel graphics, CRT halftone studies, ASCII experiments, and independent zine prints brought together inside an interactive WebGL refraction reel.
                </p>
                <p>
                  Drag horizontally, swipe with trackpad, or use ← → arrow keys to cycle through works; click the centered card to expand inside the WebGL lens or inspect full-res &amp; B/W editions below.
                </p>
              </div>
            </ScrollRevealBlock>

            <ScrollRevealBlock delay={0.08}>
              <div className="flex-stage">
                <div className="flex-carousel-wrap">
                  <FlexCarousel
                    items={FLEX_SHOWCASE_ITEMS}
                    preset="liquid"
                    intro="bloom"
                    cardHeight={isMobile ? 0.54 : 0.56}
                    gap={isMobile ? 12 : 18}
                    radius={0}
                    squeeze={0.22}
                    dispersion={isMobile ? 0.2 : 0.36}
                    focusOnClick
                    captions
                    captureWheel={false}
                    onChange={(idx) => setActiveSlideIndex(idx)}
                  />
                </div>
                <div className="flex-stage-bar">
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      ACTIVE: {activeShowcase.title}
                    </div>
                    <div className="flex-stage-hint">{activeShowcase.subtitle}</div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <SpecularButton
                      size="sm"
                      radius={2}
                      tint="#ffffff"
                      tintOpacity={0.07}
                      textColor="#f5f5f5"
                      lineColor="#fe3b1f"
                      baseColor="#525252"
                      className="specular-brutal specular-brutal--sm"
                      onClick={() =>
                        openModal({
                          image: activeShowcase.src,
                          title: activeShowcase.title,
                          subtitle: activeShowcase.subtitle,
                          variantImage: activeShowcase.variantSrc,
                          variantLabel: activeShowcase.variantLabel
                            ? `Switch to ${activeShowcase.variantLabel}`
                            : null,
                        })
                      }
                    >
                      Inspect Full Sheet {activeShowcase.variantSrc ? '· B/W' : ''} ↗
                    </SpecularButton>
                    <a href="#archive" className="btn btn--vermilion">
                      Jump to Full Grid ({ARCHIVE_WORKS.length})
                    </a>
                  </div>
                </div>
              </div>
            </ScrollRevealBlock>

            {/* CCTV VISION FEATURED DUO + AI COMMERCE READINESS */}
            <ScrollRevealBlock delay={0.12} style={{ marginTop: 40 }}>
              <div className="cctv-grid">
                <article
                  className="cctv-card"
                  onClick={() =>
                    openModal({
                      image: './assets/works/cctv-vision-01.jpg',
                      title: 'CCTV Vision 01 — Street Telemetry',
                      subtitle:
                        'AI-prompted editorial portrait fusing coastal low-angle framing with [CCTV_04] bounding boxes, magenta pixel faults, and OCR memory-error telemetry.',
                    })
                  }
                >
                  <div className="cctv-card-media">
                    <img
                      src="./assets/works/cctv-vision-01.jpg"
                      alt="CCTV Vision 01 — Street Telemetry"
                      loading="lazy"
                    />
                    <span className="cctv-badge">CCTV VISION · 01</span>
                  </div>
                  <div className="cctv-meta">
                    <strong>CCTV Vision 01 — Street Telemetry</strong>
                    <span>AI visual prompting · [CCTV_04] HUD, OCR telemetry &amp; hot-magenta pixel fault overlay.</span>
                  </div>
                </article>

                <article
                  className="cctv-card"
                  onClick={() =>
                    openModal({
                      image: './assets/works/cctv-vision-02.jpg',
                      title: 'CCTV Vision 02 — Vision Studio',
                      subtitle:
                        'Wide low-angle street fashion study with [subject_track] & [PART_torso] computer-vision overlays and magenta pixel corruption mask.',
                    })
                  }
                >
                  <div className="cctv-card-media">
                    <img
                      src="./assets/works/cctv-vision-02.jpg"
                      alt="CCTV Vision 02 — Vision Studio"
                      loading="lazy"
                    />
                    <span className="cctv-badge">CCTV VISION · 02</span>
                  </div>
                  <div className="cctv-meta">
                    <strong>CCTV Vision 02 — Vision Studio</strong>
                    <span>AI visual prompting · Wide-angle lookbook pose with [PART_head / torso] tracking boxes.</span>
                  </div>
                </article>
              </div>

              <div className="ai-pillars-grid">
                {AI_COMMERCE_PILLARS.map((pillar) => (
                  <div key={pillar.code} className="ai-pillar">
                    <div className="ai-pillar-code">AI COMMERCE · {pillar.code}</div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </div>
                ))}
              </div>
            </ScrollRevealBlock>
          </div>
        </section>

        {/* 01B · AI-BUILT PWA HUB & 8 LIVE CREATIVE APPS */}
        <section id="apps" className="band band--dark">
          <div className="wrap">
            <ScrollSectionBar title="1.2 RIDDLEBUSH ARCHIVE — AI-BUILT PWA HUB (8 LIVE APPS)" num="01B" />

            <ScrollRevealBlock>
              <div className="pwa-hero-card">
                <div
                  className="pwa-hero-media"
                  onClick={() =>
                    openModal({
                      image: './assets/works/riddlebush-app-hub.jpg',
                      title: 'Riddlebush Archive — Mega Studio // Core V6.2 (PWA Hub)',
                      subtitle:
                        'AI-assisted Progressive Web App uniting 8 live creative engines and satellite Vite apps.',
                    })
                  }
                >
                  <img
                    src="./assets/works/riddlebush-app-hub.jpg"
                    alt="Riddlebush Archive Mega Studio Core V6.2 PWA Hub interface"
                    loading="lazy"
                  />
                </div>
                <div className="pwa-hero-body">
                  <div>
                    <span className="pwa-status">ONLINE · 8 LIVE APPS · PWA READY</span>
                    <h3>RIDDLEBUSH ARCHIVE MEGA STUDIO // CORE V6.2</h3>
                    <p>
                      A Progressive Web App (PWA) hub built with AI-assisted workflows uniting 3 local core engines and 5 satellite Vite apps for real-time MediaPipe tracking, CCTV glitch processing, generative typography, and video compositing.
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <a
                      href={PROFILE.links.riddlebushApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--vermilion"
                    >
                      Launch PWA Hub ↗
                    </a>
                    <a
                      href="https://cctv-vision-studio.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                    >
                      Open CCTV Vision Studio ↗
                    </a>
                  </div>
                </div>
              </div>
            </ScrollRevealBlock>

            <ScrollRevealBlock delay={0.08}>
              <div className="apps-grid">
                {RIDDLEBUSH_APPS.map((app) => (
                  <a
                    key={app.name}
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="app-card"
                  >
                    <div>
                      <div className="app-card-top">
                        <span>{app.category}</span>
                        <span className="app-badge">{app.badge}</span>
                      </div>
                      <h4>{app.name}</h4>
                      <p>{app.description}</p>
                      <div className="app-tags">
                        {app.tags.map((tag) => (
                          <span key={tag} className="app-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="app-launch">Open Live App ↗</span>
                  </a>
                ))}
              </div>
            </ScrollRevealBlock>
          </div>
        </section>

        {/* 02 · INTERACTIVE INDEX (OPTIONWHEEL · LIGHT) */}
        <section id="contents" className="band band--light">
          <div className="wrap">
            <ScrollSectionBar title="2.0 INTERACTIVE PORTFOLIO INDEX" num="02" />

            <ScrollRevealBlock>
              <div className="contents-split">
                <div className="contents-left">
                  <div>
                    <div className="contents-giant">CONTENTS</div>
                    <p style={{ fontSize: 13, color: 'var(--muted-light)', marginTop: 18 }}>
                      Spin, drag, or click the orbital index wheel to preview chapters across visual craft, English coursework, and published work.
                    </p>
                  </div>

                  <div className="wheel-preview-card">
                    <div className="wheel-preview-meta">
                      <span>{activeSection.group}</span>
                      <span>
                        {activeSection.code} · {activeSection.metric}
                      </span>
                    </div>
                    <h3 className="wheel-preview-title">{activeSection.label}</h3>
                    <p className="wheel-preview-desc">{activeSection.summary}</p>
                    <SpecularButton
                      size="sm"
                      radius={2}
                      tint="#fe3b1f"
                      tintOpacity={0.95}
                      textColor="#ffffff"
                      lineColor="#ffffff"
                      baseColor="#000000"
                      className="specular-brutal specular-brutal--sm"
                      onClick={() => scrollTo(activeSection.id)}
                    >
                      Open {activeSection.label} →
                    </SpecularButton>
                  </div>
                </div>

                <div className="wheel-stage">
                  <div className="wheel-stage-caption">
                    <span>DRAG / SCROLL WHEEL OR CLICK OPTION</span>
                    <span style={{ color: 'var(--vermilion)' }}>
                      0{activeTocIndex + 1} / 0{INDEX_SECTIONS.length}
                    </span>
                  </div>

                  <OptionWheel
                    items={INDEX_SECTIONS.map((s) => s.label)}
                    defaultSelected={0}
                    side="left"
                    fontSize={isMobile ? 1.25 : 1.75}
                    spacing={isMobile ? 1.65 : 1.55}
                    curve={isMobile ? 0.45 : 0.85}
                    tilt={isMobile ? 5 : 7}
                    blur={isMobile ? 0.8 : 1.4}
                    fade={0.28}
                    minOpacity={0.14}
                    inset={isMobile ? 16 : 32}
                    textColor="#737373"
                    activeColor="#ffffff"
                    onChange={(idx) => setActiveTocIndex(idx)}
                  />

                  <div className="wheel-quick-pills">
                    {INDEX_SECTIONS.map((sec, idx) => (
                      <button
                        key={sec.id}
                        type="button"
                        className="wheel-pill"
                        data-active={idx === activeTocIndex}
                        onClick={() => scrollTo(sec.id)}
                      >
                        {sec.code} {sec.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollRevealBlock>
          </div>
        </section>

        {/* 03 · EFDM SOCIAL MEDIA CAMPAIGNS (LIGHT) */}
        <section id="campaigns" className="band band--light">
          <div className="wrap">
            <ScrollSectionBar title="3.1 SOCIAL MEDIA CAMPAIGNS — LINGUISTIC &amp; VISUAL" num="03" />

            <ScrollRevealBlock>
              <div className="ed-intro">
                <h2>STRAIGHT OUTTA SLANG.</h2>
                <p>
                  A 4-panel continuous social carousel created for English for Digital Media, decoding N.W.A's 1980s West Coast lexicon (<em>Gankin'</em>, <em>Wuddup</em>, <em>Naw</em>, <em>Sucka</em>) through archival B&amp;W halftones and red brush typography.
                </p>
                <p>
                  Connects linguistic analysis (context, meaning, examples, and cultural note) with torn-paper editorial collage—demonstrating how English storytelling translates into shareable visual campaigns.
                </p>
              </div>
            </ScrollRevealBlock>

            <ParallaxFrame
              onClick={() =>
                openModal({
                  image: './assets/works/straight-outta-slang.jpg',
                  title: 'Straight Outta Slang — Decoding N.W.A’s Lexicon (4-Panel Carousel)',
                })
              }
            >
              <img
                src="./assets/works/straight-outta-slang.jpg"
                alt="Straight Outta Slang 4-panel hip-hop linguistic carousel"
              />
            </ParallaxFrame>

            <ScrollRevealBlock delay={0.08}>
              <div className="split-2" style={{ paddingTop: 28, borderTop: '1px solid var(--rule-light)' }}>
                <div
                  style={{ border: '1px solid var(--black)', overflow: 'hidden', cursor: 'zoom-in', background: '#f5f5f3' }}
                  onClick={() =>
                    openModal({
                      image: './assets/campaign-cendol.jpg',
                      title: '"Authentic Creamy & Refreshing" — Es Cendol Social Media Campaign',
                    })
                  }
                >
                  <img
                    src="./assets/campaign-cendol.jpg"
                    alt="Authentic Creamy and Refreshing Es Cendol Social Media Campaign Poster"
                    style={{ width: '100%', maxHeight: 540, objectFit: 'contain' }}
                  />
                </div>

                <div>
                  <span className="tag-box" style={{ display: 'inline-block', marginBottom: 14 }}>
                    3.2 CULINARY CAMPAIGN CASE STUDY
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 36, lineHeight: 1.02, marginBottom: 16 }}>
                    "AUTHENTIC CREAMY &amp; REFRESHING"
                  </h3>
                  <div className="par-stack">
                    <div className="par-box">
                      <h4>Problem</h4>
                      <p>
                        Traditional Indonesian street beverages such as Es Cendol are often framed with cluttered local templates, limiting cross-cultural appeal on minimalist English social feeds.
                      </p>
                    </div>
                    <div className="par-box">
                      <h4>Action</h4>
                      <p>
                        Paired macro studio photography on an off-white ground with sharp editorial typography and persuasive English copy:{' '}
                        <em>"Beat the tropical heat with pandan jelly, coconut milk, and palm sugar. 100% natural plant-based recipe. Grab a cup from a local vendor today."</em>
                      </p>
                    </div>
                    <div className="par-box">
                      <h4>Result &amp; Experience</h4>
                      <p>
                        Produced a feed-ready campaign asset aligned with social media visual direction practiced during my Visual Designer internship at Radio CBB 105.4 FM (Jun–Sep 2025).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollRevealBlock>
          </div>
        </section>

        {/* 04 · ONLINE NEWS ARTICLE (5W+1H) & NOSLLTL JOURNAL (DARK) */}
        <section id="journalism" className="band band--dark">
          <div className="wrap">
            <ScrollSectionBar title="4.1 ONLINE JOURNALISM (5W+1H) &amp; ACADEMIC RESEARCH" num="04" />

            <ScrollRevealBlock>
              <div className="split-2">
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, lineHeight: 1.04, marginBottom: 12 }}>
                    PMKM AT TAMAN BACA SITU ROMPONG
                  </h2>
                  <p style={{ fontSize: 14, color: 'var(--muted-dark)', marginBottom: 16 }}>
                    Kompasiana feature report (Sep 15, 2025 · 563 words) documenting Universitas Pamulang English Literature students teaching speaking via illustrated storybooks.
                  </p>

                  <table className="tbl-5w">
                    <tbody>
                      {NEWS_5W1H.map(([k, v]) => (
                        <tr key={k}>
                          <th>{k}</th>
                          <td>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <a href={PROFILE.links.kompasiana} target="_blank" rel="noopener noreferrer" className="btn btn--vermilion">
                    Read Full Kompasiana Article ↗
                  </a>
                </div>

                <div id="publication">
                  <ParallaxFrame
                    style={{ marginBottom: 20 }}
                    onClick={() =>
                      openModal({
                        image: './assets/kompasiana-pmkm.jpg',
                        title: 'PMKM English Literacy Session — Taman Baca Situ Rompong',
                      })
                    }
                  >
                    <img src="./assets/kompasiana-pmkm.jpg" alt="PMKM community service with children at Taman Baca Situ Rompong" />
                  </ParallaxFrame>

                  <span className="tag-box" style={{ borderColor: 'var(--vermilion)', color: 'var(--vermilion)' }}>
                    PEER-REVIEWED JOURNAL · NOSLLTL (UNPAM)
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 25, lineHeight: 1.15, marginTop: 12 }}>
                    Efektivitas Buku Cerita Bergambar Dalam Meningkatkan Kemampuan Berbicara Bahasa Inggris Anak Di Ruang Belajar Nonformal
                  </h3>

                  <div className="cite-card">
                    <strong>Chicago Author-Date Citation:</strong>
                    <br />
                    Zahra, Zabina Aulia, Nadya Zulaika, Asri Astuti, Fanny Khofifah, Khaira Ayuda Ramadhani, Ika Ratantra Pujawali, Kidero Fairuz Nadhif, Muhammad Rayhan Diaz, and{' '}
                    <strong>Raihan Farid Burman Fahreza</strong>. 2025. "Efektivitas Buku Cerita Bergambar Dalam Meningkatkan Kemampuan Berbicara Bahasa Inggris Anak Di Ruang Belajar Nonformal."{' '}
                    <em>Pengabdian: The National Online Journal of Community Service on Linguistics, Language Teaching, Literature and Culture</em> 2 (3): 112–18.
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <a href={PROFILE.links.noslltlCitation} target="_blank" rel="noopener noreferrer" className="btn btn--vermilion">
                      OJS Citation Record ↗
                    </a>
                    <a href={PROFILE.links.noslltlDoi} target="_blank" rel="noopener noreferrer" className="btn">
                      DOI 10.32493 ↗
                    </a>
                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        handleCopy(
                          'cite',
                          'Zahra, Zabina Aulia, et al., and Raihan Farid Burman Fahreza. 2025. "Efektivitas Buku Cerita Bergambar Dalam Meningkatkan Kemampuan Berbicara Bahasa Inggris Anak Di Ruang Belajar Nonformal." Pengabdian (NOSLLTL) 2 (3): 112–18. https://doi.org/10.32493/noslltl.v2i3.55152.'
                        )
                      }
                    >
                      {copied === 'cite' ? 'Copied Citation' : 'Copy Citation'}
                    </button>
                  </div>
                </div>
              </div>
            </ScrollRevealBlock>
          </div>
        </section>

        {/* 05 · LITERARY COLLABORATION + CONNECTS.PEOPLE BRAND IDENTITY (LIGHT) */}
        <section id="literature" className="band band--light">
          <div className="wrap">
            <ScrollSectionBar title="5.1 LITERARY PRINT &amp; CONNECTS.PEOPLE IDENTITY SYSTEM" num="05" />

            <ScrollRevealBlock>
              <div className="split-2" style={{ paddingBottom: 48, borderBottom: '1px solid var(--rule-light)' }}>
                <div>
                  <span className="tag-box">THE ART OF WORDS · PAGES 39–43 · DEC 2025</span>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 0.95, marginTop: 14 }}>
                    "NOVEMBER IN GADOG"
                  </h2>
                  <p style={{ fontSize: 14.5, color: 'var(--muted-light)', marginTop: 12 }}>
                    Original English short story published in <em>The Art of Words</em> (CV Detak Pustaka, vi + 136 pp.), directly inspired by Bogor indie band Texpack's track <em>"Gadog"</em>.
                  </p>
                </div>
                <div style={{ padding: 24, border: '1px solid var(--black)', background: 'var(--surface)' }}>
                  <p style={{ fontSize: 15, lineHeight: 1.65 }}>
                    “He had always tried to be a ‘hipster.’ To be relevant. To be cool. But in the face of this bowl of <em>Ketoprak</em> and these rough workers, Baskara realized he was merely mediocre... He didn’t need to be a hipster. He didn’t need to be a lifestyle journalist. He just needed to be honest.”
                  </p>
                  <p style={{ fontSize: 13, fontWeight: 700, marginTop: 12, color: 'var(--vermilion)' }}>
                    “THAT MORNING, IN GADOG, HE FINALLY WROTE.”
                  </p>
                </div>
              </div>
            </ScrollRevealBlock>

            <div id="connectspeople" style={{ paddingTop: 48 }}>
              <ScrollRevealBlock>
                <div className="ed-intro">
                  <h2>CONNECTS.PEOPLE IDENTITY</h2>
                  <p>
                    Complete visual identity system built around an organic, hand-inked DIY zine aesthetic: bright cyan/turquoise letterforms on warm cream paper paired with a recurring stick-figure mascot.
                  </p>
                  <p>
                    Deliverables include a wide horizontal lockup banner, primary stacked avatar badge, isolated dry-brush icon badge, and floral community poster.
                  </p>
                </div>
              </ScrollRevealBlock>

              <ParallaxFrame
                onClick={() =>
                  openModal({
                    image: './assets/works/connectspeople-placement.jpg',
                    title: 'connects.people — Horizontal Wordmark Placement Banner',
                  })
                }
              >
                <img src="./assets/works/connectspeople-placement.jpg" alt="connects.people horizontal wordmark placement" />
              </ParallaxFrame>

              <ScrollRevealBlock delay={0.08}>
                <div className="cp-grid">
                  <TiltedCard
                    imageSrc="./assets/works/connectspeople-poster.jpg"
                    altText="connects.people community poster with hand-drawn flowers"
                    tag="POSTER · 4:5"
                    title="Community Poster V1"
                    subtitle="Hand-drawn floral border & stick-figure watermark."
                    aspect="4 / 5"
                    onClick={() =>
                      openModal({
                        image: './assets/works/connectspeople-poster.jpg',
                        title: 'connects.people — Brand Poster V1',
                      })
                    }
                  />
                  <TiltedCard
                    imageSrc="./assets/works/connectspeople-logo1.png"
                    altText="connects.people circular stacked badge"
                    tag="BADGE 01 · 1:1"
                    title="Stacked Circular Mark"
                    subtitle="Turquoise organic wordmark with mascot integration."
                    aspect="1 / 1"
                    onClick={() =>
                      openModal({
                        image: './assets/works/connectspeople-logo1.png',
                        title: 'connects.people — Stacked Logo Badge 1V1',
                      })
                    }
                  />
                  <TiltedCard
                    imageSrc="./assets/works/connectspeople-logo2.png"
                    altText="connects.people isolated dry-brush stick-figure emblem"
                    tag="BADGE 02 · 1:1"
                    title="Mascot Emblem Mark"
                    subtitle="Isolated dry-brush character badge with offset ink shadow."
                    aspect="1 / 1"
                    onClick={() =>
                      openModal({
                        image: './assets/works/connectspeople-logo2.png',
                        title: 'connects.people — Mascot Emblem Badge 2V1',
                      })
                    }
                  />
                </div>
              </ScrollRevealBlock>
            </div>
          </div>
        </section>

        {/* 06 · ART DIRECTION, APPAREL, STICKERS & ZINE ARCHIVE (DARK) */}
        <section id="archive" className="band band--dark">
          <div className="wrap">
            <ScrollSectionBar title="6.1 GRAPHIC DESIGN, APPAREL MOCKUPS &amp; ZINE ARCHIVE" num="06" />

            <ScrollRevealBlock>
              <div className="ed-intro">
                <h2>COMPLETE VISUAL ARCHIVE.</h2>
                <p>
                  Full archive combining new apparel studies (Patti Smith, Alvvays, The Radio Dept., The Sundays, Sade), Aphex Twin &amp; ASCII/Horses posters, AONC stickers, and zine works.
                </p>
                <p>
                  Filter by category or inspect any artwork via 3D TiltedCard—items marked B/W Edition support live colorway switching inside the viewer.
                </p>
              </div>
            </ScrollRevealBlock>

            <div className="filter-row" role="group" aria-label="Filter artwork archive">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className="filter-btn"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <motion.div className="archive-grid" layout>
              <AnimatePresence mode="popLayout">
                {visibleWorks.map((work, i) => (
                  <motion.div
                    key={work.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.36, delay: Math.min((i % 3) * 0.06, 0.18), ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TiltedCard
                      imageSrc={work.image}
                      altText={work.title}
                      tag={work.variantImage ? `${work.tag} · B/W` : work.tag}
                      title={work.title}
                      subtitle={work.subtitle}
                      aspect={work.aspect}
                      onClick={() => openModal(work)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* 07 · TYPOGRAPHY, COLOURS, CREDENTIALS & FOLDERFLOAT DOSSIER (LIGHT) */}
        <section id="system" className="band band--light">
          <div className="wrap">
            <ScrollSectionBar title="7.1 VISUAL SYSTEM, CREDENTIALS &amp; EFDM DOSSIER" num="07" />

            <ScrollRevealBlock>
              <div className="scale-specimen">
                <div className="scale-row">
                  <span className="scale-pct">50% SCALE</span>
                  <div className="scale-word" style={{ transform: 'scaleX(0.5)' }}>
                    PORTFOLIO · EDITORIAL SYSTEM
                  </div>
                </div>
                <div className="scale-row">
                  <span className="scale-pct">100% SCALE</span>
                  <div className="scale-word" style={{ transform: 'scaleX(1)' }}>
                    FREE SCALE
                  </div>
                </div>
                <div className="scale-row">
                  <span className="scale-pct">155% SCALE</span>
                  <div className="scale-word" style={{ transform: 'scaleX(1.55)', color: 'var(--vermilion)' }}>
                    STAY REAL
                  </div>
                </div>
              </div>

              <div className="swatch-grid">
                <div className="swatch" style={{ background: '#000000', color: '#FFFFFF' }}>
                  <span>PRIMARY BLACK</span>
                  <span>#000000 · RGB 0,0,0</span>
                </div>
                <div className="swatch" style={{ background: '#FFFFFF', color: '#000000', borderLeft: '1px solid #000', borderRight: '1px solid #000' }}>
                  <span>PRIMARY WHITE</span>
                  <span>#FFFFFF · RGB 255,255,255</span>
                </div>
                <div className="swatch" style={{ background: '#FE3B1F', color: '#FFFFFF' }}>
                  <span>VERMILION ACCENT</span>
                  <span>#FE3B1F · RGB 254,59,31</span>
                </div>
              </div>
            </ScrollRevealBlock>

            <ScrollRevealBlock delay={0.08}>
              <div className="split-2">
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 12 }}>
                    EXPERIENCE &amp; ROLES
                  </h3>
                  <table className="tbl-5w">
                    <tbody>
                      {EXPERIENCE.map(([org, role, period]) => (
                        <tr key={org}>
                          <th style={{ width: 110 }}>{period}</th>
                          <td>
                            <strong>{org}</strong> — {role}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 12 }}>
                    CERTIFICATIONS ({CERTIFICATIONS.length}) &amp; STACK
                  </h3>
                  <div className="par-stack">
                    {CERTIFICATIONS.map((cert) => (
                      <div key={cert.title} className="par-box" style={{ padding: '12px 15px' }}>
                        <h4>{cert.title}</h4>
                        <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--vermilion)', marginBottom: 3 }}>
                          {cert.meta}
                        </p>
                        <p style={{ fontSize: 12.8 }}>{cert.detail}</p>
                      </div>
                    ))}
                    <div className="par-box" style={{ padding: '12px 15px' }}>
                      <h4>Tools &amp; Stack</h4>
                      <p style={{ fontSize: 12.8 }}>
                        AI Prompting, CapCut / VN, TikTok &amp; Instagram Workflows, Adobe Photoshop, Adobe Illustrator, Affinity, Figma, React, ReactBits, Canva.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollRevealBlock>

            {/* REACTBITS FOLDERFLOAT PHYSICS DOSSIER */}
            <ScrollRevealBlock delay={0.12}>
              <div className="folder-stage">
                <div className="folder-stage-kicker">
                  <span>INTERACTIVE ARCHIVE DOSSIER · MATTER.JS ZERO-G PILLS</span>
                  <span style={{ color: 'var(--vermilion)' }}>CLICK FOLDER TO RELEASE PROOFS</span>
                </div>
                <FolderFloat
                  items={DOSSIER_ITEMS}
                  label="EFDM & CREDENTIALS"
                  sublabel="6 Verified Proofs"
                  trigger="click"
                  closeOnSelect={false}
                  physics
                  drift={0.45}
                  folderColor="#1f1f23"
                  frontColor="#fe3b1f"
                  paperColor="#ffffff"
                  itemColor="#ffffff"
                  itemTextColor="#000000"
                  labelColor="#ffffff"
                  width={isMobile ? 176 : 216}
                  height={isMobile ? 128 : 152}
                  radius={12}
                  spread={isMobile ? 140 : 195}
                  lift={isMobile ? 18 : 34}
                  tilt={7}
                  onSelect={handleDossierSelect}
                />
              </div>
            </ScrollRevealBlock>
          </div>
        </section>

        {/* 08 · CONTACT & CHANNELS (DARK) */}
        <section id="voice" className="band band--dark" style={{ paddingBottom: 88 }}>
          <div id="contact" className="wrap">
            <ScrollSectionBar title="8.1 DIRECT CHANNELS &amp; CV" num="08" />

            <ScrollRevealBlock>
              <div className="voice-split">
                <div>
                  <p style={{ fontSize: 15, color: 'var(--muted-dark)', marginBottom: 20 }}>
                    {PROFILE.name}
                    <br />
                    {PROFILE.location} · {PROFILE.phone}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
                    <SpecularButton
                      size="md"
                      radius={2}
                      tint="#fe3b1f"
                      tintOpacity={0.95}
                      textColor="#ffffff"
                      lineColor="#ffffff"
                      baseColor="#fe3b1f"
                      className="specular-brutal"
                      onClick={() => {
                        window.location.href = `mailto:${PROFILE.email}`;
                      }}
                    >
                      Send Email ↗
                    </SpecularButton>
                    <SpecularButton
                      size="md"
                      radius={2}
                      tint="#ffffff"
                      tintOpacity={0.07}
                      textColor="#f5f5f5"
                      lineColor="#fe3b1f"
                      baseColor="#525252"
                      className="specular-brutal"
                      onClick={() => handleCopy('email', PROFILE.email)}
                    >
                      {copied === 'email' ? 'Email Copied!' : 'Copy Email'}
                    </SpecularButton>
                    <SpecularButton
                      size="md"
                      radius={2}
                      tint="#ffffff"
                      tintOpacity={0.05}
                      textColor="#f5f5f5"
                      lineColor="#ffffff"
                      baseColor="#404040"
                      className="specular-brutal"
                      onClick={() => window.open('./cv.html', '_blank', 'noopener,noreferrer')}
                    >
                      Open English CV ↗
                    </SpecularButton>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
                    <a href={PROFILE.links.vercel} target="_blank" rel="noopener noreferrer">
                      Vercel Live — {PROFILE.links.vercel} ↗
                    </a>
                    <a href={PROFILE.links.riddlebushApp} target="_blank" rel="noopener noreferrer">
                      Riddlebush PWA Hub (8 Apps) — {PROFILE.links.riddlebushApp} ↗
                    </a>
                    <a href={PROFILE.links.figmaDesign} target="_blank" rel="noopener noreferrer">
                      Figma Design — {PROFILE.links.figmaDesign} ↗
                    </a>
                    <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                      GitHub — github.com/raihanfaridburmanfahreza-code ↗
                    </a>
                    <a href={PROFILE.links.instagram} target="_blank" rel="noopener noreferrer">
                      Instagram — @0111.0010_ · @untitledvideotape · @riddlebusharchive ↗
                    </a>
                    <a href={PROFILE.links.x} target="_blank" rel="noopener noreferrer">
                      X (Twitter) — @alsoknovvnas ↗
                    </a>
                  </div>
                </div>

                <div className="voice-giant" style={{ textAlign: 'right' }}>
                  WORK<span className="accent-dot">.</span>
                  <br />
                  CONNECT
                </div>
              </div>
            </ScrollRevealBlock>
          </div>
        </section>
      </main>

      {/* LIGHTBOX WITH COLORWAY VARIANT TOGGLE */}
      {modalItem && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setModalItem(null)}>
          <img
            src={useVariant && modalItem.variantImage ? modalItem.variantImage : modalItem.image}
            alt={modalItem.title}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <span>
              <strong>{modalItem.title}</strong>
              {modalItem.subtitle ? ` — ${modalItem.subtitle}` : ''}
            </span>
            {modalItem.variantImage && (
              <button
                type="button"
                className="btn"
                onClick={() => setUseVariant((v) => !v)}
              >
                {useVariant
                  ? `Show ${modalItem.primaryLabel || 'Primary Edition'}`
                  : modalItem.variantLabel || 'Switch Colorway'}
              </button>
            )}
            <button type="button" className="btn btn--vermilion" onClick={() => setModalItem(null)}>
              Close ×
            </button>
          </div>
        </div>
      )}
    </MotionConfig>
  );
}
