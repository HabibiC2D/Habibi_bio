import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import './App.css'

const photos = {
  hero: '/assets/photos/Sagar_Dubai_Cinematic_Hero.webp',
  seated: '/assets/photos/Sagar_Black_Outfit_Seated_01.webp',
  smile: '/assets/photos/Sagar_Black_White_Smiling_Portrait.webp',
  bmw: '/assets/photos/Sagar_BMW_Black_White.webp',
  closeup: '/assets/photos/Sagar_Closeup_Portrait.webp',
  denim: '/assets/photos/Sagar_Denim_Closeup.webp',
  thoughtful: '/assets/photos/Sagar_Denim_Thoughtful_Portrait.webp',
  balcony: '/assets/photos/Sagar_Dubai_Balcony.webp',
  waterfront: '/assets/photos/Sagar_Dubai_Waterfront.webp',
  suit: '/assets/photos/Sagar_Formal_Suit_With_Trophy.webp',
  navy: '/assets/photos/Sagar_Navy_Shirt_Portrait.webp',
  outdoor: '/assets/photos/Sagar_Outdoor_Seated.webp',
  pause: '/assets/photos/Sagar_Power_of_Pause.webp',
  threePiece: '/assets/photos/Sagar_Three_Piece_Suit.webp',
  vintage: '/assets/photos/Sagar_Vintage_Golden_Portrait.webp',
  night: '/assets/photos/Sagar_White_Shirt_Night.webp',
  sandeep1: '/assets/photos/Sandeep_One.webp',
  sandeep2: '/assets/photos/Sandeep_2.webp',
}

const trophies = [
  { title: 'Youngest Millionaire Trader', place: 'London', year: '2024', image: '/assets/trophies/2024_Youngest_Millionaire_Trader_London.webp' },
  { title: 'Crypto Expo Dubai', place: 'Dubai', year: '2024', image: '/assets/trophies/2024_Crypto_Expo_Dubai.webp' },
  { title: 'Best Businessman of the Year', place: 'Los Angeles', year: '2025', image: '/assets/trophies/2025_Best_Businessman_Los_Angeles.webp' },
  { title: 'Special Achievement Award', place: 'DPIIT, India', year: '2026', image: '/assets/trophies/2026_DPIIT_Special_Achievement_India.webp' },
  { title: 'AI & Blockchain Visionary Entrepreneur', place: 'The Economic Times, India', year: '2026', image: '/assets/trophies/2026-08-04_Economic_Times_AI_Blockchain_Visionary.webp' },
]

const chapters = [
  ['When Five Rupees Was a Luxury', 'A childhood memory of watching other children enjoy what his family could not afford shaped an early understanding of responsibility, gratitude, and ambition.'],
  ['Humble Roots, Deep Faith', 'Faith and family rituals created an inner foundation long before achievement brought wider recognition.'],
  ['Choosing a Road Less Traveled', 'Personal conviction became more important than familiar expectations as Sagar began defining his own direction.'],
  ['The First Financial Leap', 'The entrepreneurial path began with courage, preparation, and a willingness to learn through action.'],
  ['The Price of Experience', 'Setbacks became lessons, and experience gradually became one of his most valuable forms of education.'],
  ['The First Crore at Seventeen', 'At seventeen, an early financial milestone marked the beginning of a larger journey toward business and purpose.'],
  ['Turning Sacrifices into Smiles', 'Success was increasingly understood through the possibility of creating comfort and opportunity for others.'],
  ['When Circumstances Changed, So Did People', 'Growth brought change, requiring discernment, resilience, and a stronger sense of self.'],
  ['A Bond Beyond Age', 'The relationships that offer honest perspective can become as important as professional networks.'],
  ['From Personal Success to Collective Growth', 'The vision expanded from individual achievement toward building enterprises and opportunity for a wider community.'],
  ['Beyond Books: The Art of Reading People', 'Life experience added emotional intelligence to formal learning.'],
  ['Faith Beyond Rituals', 'Spiritual practice evolved from tradition into an everyday discipline of humility and resolve.'],
  ['Wealth with Purpose', 'Capital was viewed not as an end, but as a tool for meaningful and responsible impact.'],
  ['A Legacy of Giving', 'Philanthropic vision remained connected to the lessons of early scarcity.'],
  ['Beyond Millions, Beyond Money', 'A deeper measure of success began to include family, time, faith, and service.'],
  ['The Battles Money Could Never Solve', 'Personal challenges revealed limits that material progress alone could not resolve.'],
  ['Happiness in the Simplest Things', 'The most enduring joys remained close to ordinary moments and meaningful relationships.'],
  ['A Life Beyond Boundaries', 'Travel, business, and global perspective broadened a childhood shaped by modest beginnings.'],
  ['The Principles Behind the Enterprise', 'SWAMI TRADERS & ENTERPRISES grew around a long-term view of trust, technology, and ambition.'],
  ['The Power of Pause', 'Reflection and deliberate restraint became essential disciplines in a demanding life.'],
  ['A Vision Beyond Myself', 'The future began to take shape as a contribution larger than personal reputation.'],
  ['Rooted in Humility', 'Recognition remained meaningful only when balanced by gratitude and perspective.'],
  ['The Priceless Things in Life', 'Health, family, trust, and time became measures of a well-led life.'],
  ['Beyond Conventional Wisdom', 'Independent thinking allowed new opportunities to be considered rather than inherited assumptions.'],
  ['The Fear Behind Success', 'Ambition was accompanied by pressure, uncertainty, and the responsibility of becoming more visible.'],
  ['The Man Behind Success', 'The public story remained inseparable from private discipline and lived experience.'],
  ['The People Who Shaped My Journey', 'Friends, family, mentors, and communities formed the human network behind the journey.'],
  ['Forged in Fire', 'Difficult seasons became evidence of endurance rather than definitions of identity.'],
  ['Destiny and Divine Design', 'Faith offered a language for uncertainty while action remained essential.'],
  ['Beyond Wealth, Beyond Success, Beyond Myself', 'The ultimate direction points toward legacy, service, future generations, and what remains after personal achievement.'],
]

function TrophyScene({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const textureLoader = new THREE.TextureLoader()
  return (
    <Canvas camera={{ position: [0, 0.5, 7], fov: 42 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.4} />
      <spotLight position={[4, 8, 5]} intensity={70} angle={0.35} penumbra={0.7} color="#fff1c7" />
      <Sparkles count={35} scale={[8, 5, 4]} size={1.2} speed={0.12} color="#d9bd7a" />
      {trophies.map((trophy, index) => (
        <Float key={trophy.title} speed={1.2} floatIntensity={0.18}>
          <TrophyPlane
            index={index}
            selected={selected}
            texture={textureLoader.load(trophy.image)}
            onClick={() => onSelect(index)}
          />
        </Float>
      ))}
      <Environment preset="city" />
    </Canvas>
  )
}

function TrophyPlane({ index, selected, texture, onClick }: { index: number; selected: number; texture: THREE.Texture; onClick: () => void }) {
  const x = (index - 2) * 2.25
  return (
    <group position={[x, selected === index ? 0.35 : 0, selected === index ? 0.9 : -0.8]} scale={selected === index ? 1.08 : 0.82} onClick={onClick}>
      <mesh>
        <planeGeometry args={[1.75, 2.25]} />
        <meshBasicMaterial map={texture} transparent alphaTest={0.05} />
      </mesh>
    </group>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedTrophy, setSelectedTrophy] = useState(0)
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Sagar Swami home"><span>SS</span><b>SAGAR SWAMI</b></a>
        <button className="menu-button" type="button" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen}>Menu <i /></button>
      </nav>

      {menuOpen && (
        <div className="menu-panel" role="dialog" aria-modal="true" aria-label="Main menu">
          <button className="menu-close" type="button" onClick={() => setMenuOpen(false)}>Close ×</button>
          {['Home', 'Journey', 'Achievements', 'Legacy', 'Vision'].map((item, index) => (
            <a key={item} href={`#${['home', 'journey', 'achievements', 'legacy', 'vision'][index]}`} onClick={() => setMenuOpen(false)}>
              <small>0{index + 1}</small><span>{item}</span>
            </a>
          ))}
        </div>
      )}

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">THE DIGITAL LEGACY</p>
          <h1 aria-label="Sagar Swami">SAGAR<br /><em>SWAMI</em></h1>
          <p className="tagline">Building Beyond Generations</p>
          <blockquote>“I believe success is not defined solely by what we achieve for ourselves, but by what we make possible for others.”</blockquote>
          <div className="hero-actions">
            <a className="button primary" href="#journey">Explore My Journey</a>
            <a className="button ghost" href="#vision">Discover the Vision</a>
          </div>
        </div>
        <div
          className="hero-portrait"
          ref={heroRef}
          onPointerMove={(event) => {
            if (!heroRef.current) return
            const rect = heroRef.current.getBoundingClientRect()
            const x = (event.clientX - rect.left) / rect.width - 0.5
            const y = (event.clientY - rect.top) / rect.height - 0.5
            heroRef.current.style.setProperty('--mx', `${x * 14}px`)
            heroRef.current.style.setProperty('--my', `${y * 10}px`)
          }}
        >
          <img src={photos.hero} alt="Sagar Swami in Dubai" />
          <div className="portrait-orbit" />
        </div>
      </section>

      <section className="stats" aria-label="Reported milestones">
        {[
          ['$782M+', 'Stated net worth'],
          ['53+', 'Reported awards & recognitions'],
          ['68', 'Reported countries visited'],
          ['800+', 'Reported flights'],
          ['17', 'First crore'],
          ['2022', 'Entrepreneurial journey'],
        ].map(([value, label]) => (
          <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </section>

      <section id="journey" className="journey-section">
        <header className="section-heading">
          <span>01 / JOURNEY</span>
          <h2>From five rupees<br />to a wider horizon.</h2>
        </header>
        <div className="story-grid">
          <figure><img src={photos.pause} alt="Sagar Swami portrait" /><figcaption>A moment of pause.</figcaption></figure>
          <article>
            <p className="lead">I remember a childhood moment when we could not afford a small ice cream. My mother became emotional, and I quietly understood how deeply love can coexist with limitation.</p>
            <p>That memory did not become a promise of material wealth. It became a reason to build with purpose, to value every opportunity, and to remain mindful of the people around me.</p>
          </article>
        </div>
        <div className="chapter-strip">
          {chapters.map(([title], index) => (
            <button type="button" key={title} onClick={() => setSelectedChapter(index)} className={selectedChapter === index ? 'active' : ''}>
              <small>{String(index + 1).padStart(2, '0')}</small><span>{title}</span>
            </button>
          ))}
        </div>
        {selectedChapter !== null && (
          <article className="chapter-reader">
            <button type="button" onClick={() => setSelectedChapter(null)}>Close chapter ×</button>
            <small>CHAPTER {String(selectedChapter + 1).padStart(2, '0')}</small>
            <h3>{chapters[selectedChapter][0]}</h3>
            <p>{chapters[selectedChapter][1]}</p>
          </article>
        )}
      </section>

      <section id="achievements" className="achievement-section">
        <header className="section-heading light">
          <span>02 / LEGACY</span>
          <h2>The Legacy<br />of Excellence</h2>
        </header>
        <div className="museum">
          <div className="museum-canvas"><TrophyScene selected={selectedTrophy} onSelect={setSelectedTrophy} /></div>
          <aside className="trophy-detail">
            <small>{trophies[selectedTrophy].year} — {trophies[selectedTrophy].place}</small>
            <h3>{trophies[selectedTrophy].title}</h3>
            <p>User-provided award description. Verification status is pending.</p>
            <div className="trophy-controls">
              <button type="button" onClick={() => setSelectedTrophy((selectedTrophy + trophies.length - 1) % trophies.length)}>← Previous</button>
              <button type="button" onClick={() => setSelectedTrophy((selectedTrophy + 1) % trophies.length)}>Next →</button>
            </div>
          </aside>
        </div>
        <div className="trophy-gallery">
          {trophies.map((trophy, index) => (
            <button type="button" key={trophy.title} onClick={() => setSelectedTrophy(index)} className={selectedTrophy === index ? 'active' : ''}>
              <img src={trophy.image} alt={trophy.title} />
              <span>{trophy.year}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="legacy" className="empire-section">
        <header className="section-heading">
          <span>03 / ENTERPRISE</span>
          <h2>One vision.<br />Many horizons.</h2>
        </header>
        <div className="empire-grid">
          <article className="empire-image"><img src={photos.threePiece} alt="Sagar Swami in a three-piece suit" /></article>
          <div className="empire-list">
            {['SWAMI TRADERS & ENTERPRISES', 'Artificial Intelligence', 'Blockchain Technology', 'Strategic Investments', 'Global Business', 'Future Foundations'].map((item, index) => (
              <div key={item}><small>0{index + 1}</small><strong>{item}</strong><span>Explore</span></div>
            ))}
          </div>
        </div>
      </section>

      <section id="vision" className="vision-section">
        <img src={photos.balcony} alt="Sagar Swami overlooking Dubai" />
        <div>
          <span>04 / VISION 2050</span>
          <h2>Building beyond<br />personal success.</h2>
          <p>A future shaped by responsible enterprise, technology, education, and philanthropy.</p>
          <a className="button primary" href="#home">Back to the beginning</a>
        </div>
      </section>

      <footer>
        <div className="footer-mark">SS</div>
        <p>SAGAR SWAMI — THE DIGITAL LEGACY</p>
        <small>Building Beyond Generations</small>
      </footer>
    </main>
  )
}

export default App
