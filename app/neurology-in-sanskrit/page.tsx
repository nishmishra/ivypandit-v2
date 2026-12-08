import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Neurology in Sanskrit & Hindi | IvyPandit',
  description: 'Public education in modern clinical neurology through Sanskrit and Hindi, with English medical terminology.',
  alternates: { canonical: '/neurology-in-sanskrit', languages:{en:'/neurology-in-sanskrit',hi:'/hi/neurology-in-sanskrit',sa:'/sa/neurology-in-sanskrit','x-default':'/neurology-in-sanskrit'} },
};

const lectures = [
  { id: 'o3bmPIIzE8c', number: '01', title: 'Introduction to the lecture series', sanskrit: 'व्याख्यानमालायाः परिचयः', hindi: 'व्याख्यानमाला का परिचय', summary: 'An introduction to the initiative to make modern neurological knowledge accessible through Sanskrit and Hindi.' },
  { id: '4b92-mWLjV4', number: '02', title: 'Stroke: causes, acute treatment and transient ischemic attack (TIA)', sanskrit: 'मस्तिष्काघातः — कारणानि, आपत्कालीनचिकित्सा, क्षणिकमस्तिष्करक्ताल्पता च', hindi: 'स्ट्रोक — कारण, आपातकालीन उपचार और टीआईए का महत्त्व', summary: 'An introductory public education lecture on what stroke is, why it occurs, available acute treatments, and the importance of urgent evaluation after a transient ischemic attack (TIA), even when symptoms resolve.' },
];

export default function NeurologyInSanskrit() {
  return <>
    <section className="pageHero">
      <div className="eyebrow">Science &amp; Research • Public medical education</div>
      <h1 lang="sa">तन्त्रिकाविज्ञानम्</h1>
      <h2 lang="sa">संस्कृत-हिन्दी-व्याख्यानमाला</h2>
      <p>Neurology in Sanskrit &amp; Hindi</p>
      <p lang="hi">अपनी भाषाओं में आधुनिक तन्त्रिका-विज्ञान को समझने का एक प्रयास।</p>
    </section>
    <main className="content">
      <section className="panel" style={{marginBottom:32}}>
        <p className="kicker">Our purpose • उद्देश्यः</p>
        <h2>Science beyond language barriers</h2>
        <p lang="sa">अस्याः व्याख्यानमालायाः उद्देश्यं संस्कृतभाषया हिन्दीभाषया च आधुनिकतन्त्रिकाविज्ञानस्य ज्ञानं जनसामान्यं प्रति प्रसारयितुम् अस्ति।</p>
        <p lang="hi">इस व्याख्यानमाला का उद्देश्य आधुनिक तन्त्रिका-विज्ञान और चिकित्सा का ज्ञान संस्कृत तथा हिन्दी के माध्यम से जनसामान्य तक पहुँचाना है। आवश्यक अंग्रेज़ी चिकित्सा शब्दावली भी साथ में समझाई जाएगी।</p>
        <p>Language should not be a barrier to scientific learning. This initiative brings evidence-based clinical neurology to the public through Sanskrit and Hindi, alongside standard English medical terminology.</p>
        <p><strong>Nishant K. Mishra, MD, PhD</strong> — Neurologist, physician-scientist and founder of IvyPandit.</p>
      </section>
      <section aria-labelledby="lectures-title">
        <p className="kicker">Watch • Learn • व्याख्यानानि</p>
        <h2 id="lectures-title" className="sectionTitle">Lecture series</h2>
        {lectures.map(lecture => <article key={lecture.id} className="panel" style={{marginBottom:28,padding:24}}>
          <p className="kicker">Lecture {lecture.number} • Sanskrit / Hindi</p>
          <h3 lang="sa">{lecture.sanskrit}</h3>
          <p lang="hi">{lecture.hindi}</p>
          <h3>{lecture.title}</h3>
          <p>{lecture.summary}</p>
          <p><Link className="btn secondary" href={lecture.number==='01'?'/neurology-in-sanskrit/introduction':'/neurology-in-sanskrit/stroke-introduction'}>Watch with trilingual notes and quiz →</Link></p>
          <p><a className="btn primary" href={`https://www.youtube.com/watch?v=${lecture.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ▷</a></p>
        </article>)}
      </section>
      <section className="panel upgradePanel"><h2>Medical terminology</h2><p>Provisional Sanskrit–Hindi–English educational equivalents.</p><Link className="btn secondary" href="/neurology-in-sanskrit/glossary">Medical glossary →</Link></section><section className="panel" style={{marginBottom:28}}>
        <p className="kicker">Planned topics • आगामी विषयाः</p>
        <h2>What we hope to cover</h2>
        <ul><li>Brain and nervous system — मस्तिष्कम् एवं तन्त्रिकातन्त्रम्</li><li>Stroke — स्ट्रोक / मस्तिष्काघात (introduced in Lecture 02)</li><li>Epilepsy — अपस्मार</li><li>Headache and migraine — शिरोवेदना एवं अर्धावभेदक</li><li>Memory, cognition and dementia — स्मृतिः, संज्ञानम् एवं मनोभ्रंशः</li><li>Brain health and prevention — मस्तिष्कस्वास्थ्यम्</li></ul>
        <p>Topics will be developed across the series; introductory stroke coverage is now included in Lecture 02. Sanskrit medical terminology is used as an educational aid alongside modern clinical definitions.</p>
      </section>
      <section className="panel">
        <h2>Educational note</h2>
        <p>These lectures provide general medical education, not personal medical advice, diagnosis or treatment. For urgent neurological symptoms, seek emergency medical care.</p>
        <div className="buttons"><Link className="btn secondary" href="/research">Science &amp; Research</Link><Link className="btn secondary" href="/videos">All lectures</Link><a className="btn primary" href="https://www.youtube.com/@IvyPandit" target="_blank" rel="noopener noreferrer">IvyPandit on YouTube</a></div>
      </section>
    </main>
  </>;
}
