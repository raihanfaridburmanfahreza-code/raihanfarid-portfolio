import { useState } from 'react';
import { BookOpen, Briefcase, FileText, FolderKanban, Home, Mail, Sparkles } from 'lucide-react';
import SplitText from './components/reactbits/SplitText';
import BlurText from './components/reactbits/BlurText';
import Magnet from './components/reactbits/Magnet';
import TiltedCard from './components/reactbits/TiltedCard';
import Dock from './components/reactbits/Dock';
import { ARCHIVE_WORKS, EXPERIENCE, NEWS_5W1H, PROFILE, TOC_GROUPS } from './data/portfolioData';

const FILTERS = ['ALL', 'ZINES & PROTEST', 'DIGITAL ART', 'BRANDING'];

export default function App() {
  const [filter, setFilter] = useState('ALL');
  const [modalItem, setModalItem] = useState(null);
  const [copied, setCopied] = useState('');

  const visibleWorks =
    filter === 'ALL' ? ARCHIVE_WORKS : ARCHIVE_WORKS.filter((item) => item.category === filter);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1800);
    } catch {
      setCopied(key);
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const dockItems = [
    { label: 'Cover', icon: <Home size={18} />, onClick: () => scrollTo('cover') },
    { label: 'Campaigns', icon: <Sparkles size={18} />, onClick: () => scrollTo('campaigns') },
    { label: 'Journal & Book', icon: <BookOpen size={18} />, onClick: () => scrollTo('publication') },
    { label: 'Zine Archive', icon: <FolderKanban size={18} />, onClick: () => scrollTo('archive') },
    { label: 'Credentials', icon: <Briefcase size={18} />, onClick: () => scrollTo('system') },
    { label: 'CV (PDF/Web)', icon: <FileText size={18} />, onClick: () => window.open('./cv.html', '_blank') },
    { label: 'Contact', icon: <Mail size={18} />, onClick: () => scrollTo('contact') },
  ];

  return (
    <>
      {/* TOP BAR */}
      <header className="top-nav">
        <div className="wrap top-nav-inner">
          <a href="#cover" className="rf-oval-wrap" aria-label="Raihan Farid Home">
            <span className="rf-oval">RF</span>
            <span style={{ fontWeight: 700, fontSize: 13, letterSpacing: '0.08em' }}>
              RAIHAN FARID
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#contents">Contents</a>
            <a href="#campaigns">EFDM Works</a>
            <a href="#connectspeople">connects.people</a>
            <a href="#archive">Archive</a>
            <a href="#system">System</a>
            <a href="#contact">Contact</a>
          </nav>

          <div style={{ display: 'flex', gap: 10 }}>
            <a href="./cv.html" target="_blank" rel="noopener noreferrer" className="btn">
              English CV
            </a>
            <a href="#contact" className="btn btn--vermilion">
              Let's Talk
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 00 · COVER (DARK) */}
        <section id="cover" className="band band--dark cover-band">
          <div className="wrap" style={{ width: '100%' }}>
            <div className="sec-bar">
              <span className="sec-bar-title">
                BRAND GUIDELINES &amp; PORTFOLIO <span className="accent-dot">/</span> VER 2.0 (EFDM)
              </span>
              <span className="sec-bar-num">00</span>
            </div>

            <SplitText text={PROFILE.shortName} as="h1" className="cover-hero-title" delay={40} />

            <div className="cover-grid">
              <div>
                <div className="brand-tag-row">
                  {PROFILE.brandWords.map((word) => (
                    <span key={word} className="tag-box">
                      {word}
                    </span>
                  ))}
                  <span className="tag-box" style={{ borderColor: 'var(--vermilion)', color: 'var(--vermilion)' }}>
                    BOGOR · UNPAM
                  </span>
                </div>
                <BlurText text={PROFILE.brandStatement} className="blur-manifesto" delay={55} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontSize: 14, color: 'var(--muted-dark)' }}>
                  {PROFILE.university}. Combining English linguistic craft, community journalism, and raw brutalist graphic systems.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <Magnet>
                    <a href="#archive" className="btn btn--vermilion">
                      Explore Graphic Archive
                    </a>
                  </Magnet>
                  <Magnet>
                    <a href={PROFILE.links.framer} target="_blank" rel="noopener noreferrer" className="btn">
                      Framer Site ↗
                    </a>
                  </Magnet>
                  <a href={PROFILE.links.figmaMake} target="_blank" rel="noopener noreferrer" className="btn">
                    Figma Make ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 · CONTENTS (LIGHT) */}
        <section id="contents" className="band band--light">
          <div className="wrap">
            <div className="sec-bar">
              <span className="sec-bar-title">1.0 PORTFOLIO INDEX &amp; NAVIGATION</span>
              <span className="sec-bar-num">01</span>
            </div>

            <div className="contents-split">
              <div className="contents-left">
                <div className="contents-giant">CONTENTS</div>
                <p style={{ fontSize: 13, color: 'var(--muted-light)', marginTop: 24 }}>
                  Structured as an editorial manual uniting EFDM academic coursework, peer-reviewed research, literary fiction, and independent zine/brand direction.
                </p>
              </div>

              <div className="contents-right">
                {TOC_GROUPS.map((grp) => (
                  <div key={grp.group} className="toc-group">
                    <h3>{grp.group}</h3>
                    <ul>
                      {grp.items.map((item) => (
                        <li key={item.label}>
                          <a href={`#${item.id}`}>{item.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02 · EFDM SOCIAL MEDIA CAMPAIGNS (LIGHT) */}
        <section id="campaigns" className="band band--light">
          <div className="wrap">
            <div className="sec-bar">
              <span className="sec-bar-title">2.1 SOCIAL MEDIA CAMPAIGNS — LINGUISTIC &amp; VISUAL</span>
              <span className="sec-bar-num">02</span>
            </div>

            <div className="ed-intro">
              <h2>STRAIGHT OUTTA SLANG.</h2>
              <p>
                A 4-panel continuous social carousel created for English for Digital Media, decoding N.W.A's 1980s West Coast lexicon (<em>Gankin'</em>, <em>Wuddup</em>, <em>Naw</em>, <em>Sucka</em>) through archival B&amp;W halftones and red brush typography.
              </p>
              <p>
                Connects linguistic analysis (context, meaning, examples, and cultural note) with torn-paper editorial collage—demonstrating how academic English storytelling translates into shareable social media visuals.
              </p>
            </div>

            <div
              className="banner-frame"
              onClick={() =>
                setModalItem({
                  image: './assets/works/straight-outta-slang.jpg',
                  title: 'Straight Outta Slang — Decoding N.W.A’s Lexicon (4-Panel Carousel)',
                })
              }
            >
              <img
                src="./assets/works/straight-outta-slang.jpg"
                alt="Straight Outta Slang 4-panel hip-hop linguistic carousel"
              />
            </div>

            <div className="split-2" style={{ paddingTop: 28, borderTop: '1px solid var(--rule-light)' }}>
              <div
                style={{ border: '1px solid var(--black)', overflow: 'hidden', cursor: 'zoom-in', background: '#f5f5f3' }}
                onClick={() =>
                  setModalItem({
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
                  2.2 CULINARY CAMPAIGN CASE STUDY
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
          </div>
        </section>

        {/* 03 · ONLINE NEWS ARTICLE (5W+1H) & NOSLLTL JOURNAL (DARK) */}
        <section id="journalism" className="band band--dark">
          <div className="wrap">
            <div className="sec-bar">
              <span className="sec-bar-title">3.1 ONLINE JOURNALISM (5W+1H) &amp; ACADEMIC RESEARCH</span>
              <span className="sec-bar-num">03</span>
            </div>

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
                <div
                  style={{ border: '1px solid var(--rule-dark)', overflow: 'hidden', cursor: 'zoom-in', marginBottom: 20 }}
                  onClick={() =>
                    setModalItem({
                      image: './assets/kompasiana-pmkm.jpg',
                      title: 'PMKM English Literacy Session — Taman Baca Situ Rompong',
                    })
                  }
                >
                  <img src="./assets/kompasiana-pmkm.jpg" alt="PMKM community service with children at Taman Baca Situ Rompong" />
                </div>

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
          </div>
        </section>

        {/* 04 · LITERARY COLLABORATION + CONNECTS.PEOPLE BRAND IDENTITY (LIGHT) */}
        <section id="literature" className="band band--light">
          <div className="wrap">
            <div className="sec-bar">
              <span className="sec-bar-title">4.1 LITERARY PRINT &amp; BRAND IDENTITY SYSTEMS</span>
              <span className="sec-bar-num">04</span>
            </div>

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

            {/* 5.1 CONNECTS.PEOPLE BRAND IDENTITY */}
            <div id="connectspeople" style={{ paddingTop: 48 }}>
              <div className="ed-intro">
                <h2>CONNECTS.PEOPLE IDENTITY</h2>
                <p>
                  Complete visual identity system built around an organic, hand-inked DIY zine aesthetic: bright cyan/turquoise letterforms on warm cream paper paired with a recurring stick-figure mascot.
                </p>
                <p>
                  Deliverables include a wide horizontal lockup banner, primary stacked avatar badge, isolated dry-brush icon badge, and floral community poster.
                </p>
              </div>

              <div
                className="banner-frame"
                onClick={() =>
                  setModalItem({
                    image: './assets/works/connectspeople-placement.jpg',
                    title: 'connects.people — Horizontal Wordmark Placement Banner',
                  })
                }
              >
                <img src="./assets/works/connectspeople-placement.jpg" alt="connects.people horizontal wordmark placement" />
              </div>

              <div className="cp-grid">
                <TiltedCard
                  imageSrc="./assets/works/connectspeople-poster.jpg"
                  altText="connects.people community poster with hand-drawn flowers"
                  tag="POSTER · 4:5"
                  title="Community Poster V1"
                  subtitle="Hand-drawn floral border & stick-figure watermark."
                  aspect="4 / 5"
                  onClick={() =>
                    setModalItem({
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
                    setModalItem({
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
                    setModalItem({
                      image: './assets/works/connectspeople-logo2.png',
                      title: 'connects.people — Mascot Emblem Badge 2V1',
                    })
                  }
                />
              </div>
            </div>
          </div>
        </section>

        {/* 05 · ART DIRECTION & GRAPHIC / ZINE ARCHIVE (DARK) */}
        <section id="archive" className="band band--dark">
          <div className="wrap">
            <div className="sec-bar">
              <span className="sec-bar-title">5.1 ART DIRECTION, ZINE ARCHIVE &amp; FRAMER WORKS</span>
              <span className="sec-bar-num">05</span>
            </div>

            <div className="ed-intro">
              <h2>BE REAL. STAY RAW.</h2>
              <p>
                Expanding my digital portfolio beyond commercial layouts into photocopied zines, screenprint protest posters, CRT collage studies, and streetwear mockups.
              </p>
              <p>
                Filter across categories or hover/click any card to inspect full-resolution artwork via ReactBits 3D TiltedCard.
              </p>
            </div>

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

            <div className="archive-grid">
              {visibleWorks.map((work) => (
                <TiltedCard
                  key={work.id}
                  imageSrc={work.image}
                  altText={work.title}
                  tag={work.tag}
                  title={work.title}
                  subtitle={work.subtitle}
                  aspect={work.aspect}
                  onClick={() => setModalItem(work)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 06 · TYPOGRAPHY, COLOURS & CREDENTIALS (LIGHT) */}
        <section id="system" className="band band--light">
          <div className="wrap">
            <div className="sec-bar">
              <span className="sec-bar-title">6.1 TYPOGRAPHY SPECIMEN, COLOURS &amp; CREDENTIALS</span>
              <span className="sec-bar-num">06</span>
            </div>

            <div className="scale-specimen">
              <div className="scale-row">
                <span className="scale-pct">50% SCALE</span>
                <div className="scale-word" style={{ transform: 'scaleX(0.5)' }}>
                  RAIHAN FARID · EDITORIAL SYSTEM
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
                  STAY RAW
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
                  PROOF &amp; CERTIFICATIONS
                </h3>
                <div className="par-stack">
                  <div className="par-box">
                    <h4>Intro to Digital Marketing — RevoU (Feb 2026)</h4>
                    <p>1-week intensive mini course · Certificate No. DMMC-09022026-01-1-00046.</p>
                  </div>
                  <div className="par-box">
                    <h4>Official Internship Certificate — Radio CBB 105.4 FM (Jul 2025)</h4>
                    <p>Awarded to Universitas Pamulang intern for visual design and campaign delivery.</p>
                  </div>
                  <div className="par-box">
                    <h4>Tools &amp; Stack</h4>
                    <p>Adobe Illustrator, Adobe Photoshop, Affinity, Figma, Framer, React, ReactBits, Canva.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 · TONE OF VOICE & CONTACT (DARK) */}
        <section id="voice" className="band band--dark" style={{ paddingBottom: 110 }}>
          <div id="contact" className="wrap">
            <div className="sec-bar">
              <span className="sec-bar-title">7.1 TONE OF VOICE &amp; CONTACT</span>
              <span className="sec-bar-num">07</span>
            </div>

            <div className="voice-split">
              <div>
                <p style={{ fontSize: 15, color: 'var(--muted-dark)', marginBottom: 20 }}>
                  Passionate. Confident. Unpretentious. Plain-speaking.
                  <br />
                  {PROFILE.location} · {PROFILE.phone}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
                  <Magnet>
                    <a href={`mailto:${PROFILE.email}`} className="btn btn--vermilion">
                      Send Email ↗
                    </a>
                  </Magnet>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => handleCopy('email', PROFILE.email)}
                  >
                    {copied === 'email' ? 'Email Copied!' : 'Copy Email'}
                  </button>
                  <a href="./cv.html" target="_blank" rel="noopener noreferrer" className="btn">
                    Open English CV ↗
                  </a>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
                  <a href={PROFILE.links.framer} target="_blank" rel="noopener noreferrer">
                    Framer Portfolio — {PROFILE.links.framer} ↗
                  </a>
                  <a href={PROFILE.links.figmaMake} target="_blank" rel="noopener noreferrer">
                    Figma Make — {PROFILE.links.figmaMake} ↗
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
                VOICE<span className="accent-dot">.</span>
                <br />
                CONNECT
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* REACTBITS FLOATING DOCK */}
      <Dock items={dockItems} />

      {/* LIGHTBOX */}
      {modalItem && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setModalItem(null)}>
          <img src={modalItem.image} alt={modalItem.title} onClick={(e) => e.stopPropagation()} />
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <span>{modalItem.title}</span>
            <button type="button" className="btn btn--vermilion" onClick={() => setModalItem(null)}>
              Close ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
