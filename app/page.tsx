import Link from 'next/link';
import SectionPathways from '../components/SectionPathways';
import styles from './home.module.css';
import { deviLessons } from '../data/learning';

export default function Home() {
  return <>
    <section className={`hero ${styles.compactHero}`}>
      <div className="heroInner">
        <div className="eyebrow">Sanskrit • Indian Knowledge Systems • Neuroscience</div>
        <h1>Ancient Wisdom. Modern Science.<br className={styles.desktopBreak} /> Knowledge Without Boundaries.</h1>
        <p>An independent educational and scholarly platform connecting Sanskrit, Indian Knowledge Systems, neuroscience and medicine.</p>
        <div className="buttons">
          <Link className="btn primary" href="/start-here">Start Learning →</Link>
          <Link className="btn secondary" href="/programmes">Explore Research →</Link>
        </div>
        <p className={styles.heroNote}>Respect tradition. Encourage curiosity. Demand rigor.</p>
      </div>
    </section>
    <div className={styles.bannerImage} role="img" aria-label="University architecture, Nishant Mishra on the Ganga, and the ghats of Varanasi" />
    <main className="main"><section aria-labelledby="pathways-title"><p className="kicker">Choose your learning pathway</p><h2 className="sectionTitle" id="pathways-title">Learn, investigate and connect</h2><div className="gatewayGrid">{[['Sanskrit & Śāstra','Texts, philosophy, grammar and literature.','/academy'],['Neurology & Medicine','Modern medicine through Sanskrit, Hindi and English.','/neurology-in-sanskrit'],['Research & IKS','Scientific evidence, traditional sources and testable questions.','/programmes'],['Digital Learning Library','Find lectures, articles and study guides.','/explore']].map(([title,summary,href])=><Link className="gatewayCard" href={href} key={href}><h3>{title}</h3><p>{summary}</p><strong>Explore →</strong></Link>)}</div></section><section className="panel upgradePanel"><h2>तन्त्रिकाविज्ञानम् — Neurology in Sanskrit &amp; Hindi</h2><p>Learn about stroke, its causes, emergency treatments and transient ischemic attacks. Two lectures are available; further modules are planned.</p><Link className="btn primary" href="/neurology-in-sanskrit/stroke-introduction">Watch lecture 2 →</Link></section>
      
      <section className="panel upgradePanel"><p className="kicker">Latest scholarship and lectures</p><h2 className="sectionTitle">What's new</h2><ul><li><Link href="/neurology-in-sanskrit/stroke-introduction">Stroke: causes, acute treatment and TIA</Link> — December 8, 2026</li><li><Link href="/research/consciousness/avadhana">Avadhāna: attention, memory and expertise</Link></li><li><Link href="/articles/ivypandit-letter-november-2026">The IvyPandit Letter — November 2026</Link></li></ul><Link className="textLink" href="/news">All news and events →</Link></section>
      
      <section className={styles.lessonSection} aria-labelledby="lessons-title">
        <div className={styles.lessonHeading}>
          <div><p className="kicker">Watch · Read · Reflect</p><h2 className="sectionTitle" id="lessons-title">Begin with a lesson</h2></div>
          <Link className="textLink" href="/videos">All lectures &amp; readings →</Link>
        </div>
        <div className={styles.lessonCards}>
          {[
            { href: '/learn/introducing-ivypandit', image: '/images/nishant-varanasi-boat.jpeg', title: 'Welcome to IvyPandit', meta: 'Sanskrit • Platform introduction', summary: 'Discover the idea behind IvyPandit and choose where to begin.' },
            { href: '/devi-bhagavata/mahatmya', image: '/images/kashi-vishwanath.jpg', title: 'Begin the Devī Bhāgavata', meta: `Hindi • Guided reading • ${deviLessons[0].duration}`, summary: 'Read and listen to the Māhātmya with notes and essential vocabulary.' },
            { href: '/learn/hindu-culture', image: '/images/cultural-page-banner.jpg', title: 'The Essence of Hindu Culture', meta: 'English • Introductory lecture', summary: 'Explore dharma, karma, and Hindu ways of life in their traditional settings.' },
          ].map(lesson => <Link key={lesson.href} href={lesson.href} className={styles.lessonCard}>
            <div className={styles.thumbnail}><img src={lesson.image} alt="" width="480" height="360" loading="lazy" /><span aria-hidden="true" className={styles.playIcon}>▷</span></div>
            <div className={styles.lessonCopy}><p className={styles.lessonMeta}>{lesson.meta}</p><h3>{lesson.title}</h3><p>{lesson.summary}</p><span className="textLink">Watch &amp; explore →</span></div>
          </Link>)}
        </div>
      </section>
      <SectionPathways />
      <section className={styles.currentStudy} aria-labelledby="current-study-title">
        <div>
          <p className="kicker">Current study • Religious Study • Hindi</p>
          <h2 className="sectionTitle" id="current-study-title">Devī Bhāgavata: read, listen and reflect</h2>
          <p>Begin with the Māhātmya, then follow the First Skandha in order. Full readings and shorter summaries have separate playlists, with chapter guides and vocabulary on IvyPandit.</p>
          <div className="buttons" style={{justifyContent:'flex-start'}}>
            <Link className="btn primary" href="/devi-bhagavata">Begin the study →</Link>
            <Link className="btn secondary" href="/videos#tradition">More religious learning →</Link>
          </div>
        </div>
        <aside className="panel">
          <h3>Continue from your last lesson</h3>
          <ol>
            <li><Link href="/devi-bhagavata/mahatmya">Māhātmya</Link></li>
            <li><Link href="/devi-bhagavata/skandha-1-chapters-1-3">First Skandha, chapters 1–3</Link></li>
            <li><Link href="/devi-bhagavata/skandha-1-chapters-4-5">First Skandha, chapters 4–5</Link></li>
          </ol>
        </aside>
      </section>
      <section className={`panel ${styles.featuredArticle}`} aria-labelledby="featured-article-title">
        <p className="kicker">Featured review • Interdisciplinary Inquiry</p>
        <h2 className="sectionTitle" id="featured-article-title">Avadhāna: attention, memory &amp; expertise</h2>
        <p>What does this living Indian performance tradition demand of attention, working memory, language and improvisation? Explore its traditional context, current literature and questions for future research.</p>
        <p><strong>Research status:</strong> a scholarly review and proposed research agenda; proposed studies are not completed findings.</p>
        <Link className="btn primary" href="/research/consciousness/avadhana">Read the review →</Link>
        <p><Link className="textLink" href="/articles">Browse articles &amp; essays →</Link></p>
      </section>
      <section className={styles.identityCard} aria-labelledby="founder-title">
        <p className="kicker">Founder</p>
        <h2 id="founder-title">Nishant K. Mishra, MD, PhD</h2>
        <p>Neurologist, physician-scientist and student of Sanskrit and Indian Knowledge Systems.</p>
        <p className={styles.identityLine}>Respect tradition. Encourage curiosity. Demand rigor.</p>
        <div className="buttons">
          <Link className="btn secondary" href="/about">About the founder →</Link>
          <Link className="btn secondary" href="/publications">Scientific publications →</Link>
          <Link className="btn secondary" href="/speaking">Invite a lecture →</Link>
          <Link className="btn secondary" href="/collaborate">Collaborate →</Link>
        </div>
        <p><Link className="textLink" href="/articles/ivypandit-letter-november-2026">Read the November IvyPandit Letter →</Link></p>
      </section>
    <section className="panel upgradePanel"><h2>Join the IvyPandit community</h2><p>Receive new lectures, selected scientific reading and study resources through The IvyPandit Letter.</p><Link className="btn primary" href="/newsletter">Subscribe or browse the archive →</Link></section></main>
  </>;
}
