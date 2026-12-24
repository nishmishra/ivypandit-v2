import LectureSearch from '../../components/LectureSearch';
import AudienceNewsletter from '../../components/AudienceNewsletter';
import LearningCollections from '../../components/LearningCollections';
const featuredAcademic = [
  {
    id: 'dr-H6IToGx4',
    start: 1104,
    label: 'ACADEMIC / INTERDISCIPLINARY',
    title: 'Mahābhārata & Neuroscience — Invited Sanskrit Forum Talk',
    summary: 'An invited scholarly appearance exploring how questions from the Mahābhārata can be placed in disciplined conversation with neuroscience, while keeping textual interpretation and scientific evidence distinct.'
  },
  {
    id: 'cNz4HNv5LdI',
    start: 0,
    label: 'ACADEMIC / INTERDISCIPLINARY',
    title: 'Attention, Memory & Cultural Expertise',
    summary: 'Attention, memory, recitation, learning, and long-duration cultural expertise considered through the lens of contemporary cognitive and neuroscience research.'
  },
  {
    id: 'FIZ5jzLfbxQ',
    start: 0,
    label: 'ACADEMIC / INTERDISCIPLINARY',
    title: 'IKS, Evidence & Research Method',
    summary: 'Philological and historical rigor alongside contemporary scientific methods, with emphasis on distinguishing interpretation, hypothesis, and evidence.'
  }
];

const featuredInquiry = [
  {
    id: 'kyvyYmwIpJg',
    start: 0,
    label: 'NEW LECTURE • INTERDISCIPLINARY INQUIRY • HINDI',
    title: 'तर्पण, संध्योपासना और स्मृति | Interdisciplinary Questions',
    summary: 'Dr. Nishant K. Mishra explores tarpaṇa, Sandhyopāsanā, ancestral remembrance, attention, memory, gratitude, and daily practice through questions from neuroscience and psychology. Traditional meaning, scientific analogy, and testable hypotheses remain distinct.'
  },
  {
    id: 'yylfBDXc5CY',
    start: 0,
    label: 'INTERDISCIPLINARY INQUIRY',
    title: 'Garbhādhāna, Preconception Health & Epigenetics',
    summary: 'Traditional responsibility before conception placed in careful conversation with preconception medicine, parental health, and epigenetics—without treating scientific analogy as proof of ritual or theological claims.'
  },
  {
    id: 'leQ_SDvEE3g',
    start: 273,
    label: 'ŚĀSTRA / PHILOSOPHY / COSMOS',
    title: 'Puruṣa Sūkta, Gītā Chapters 10–11 & the Vedic Cosmos',
    summary: 'The cosmic Puruṣa, Kṛṣṇa’s vibhūtis, the Viśvarūpa, creation, and divine immanence and transcendence—presented as theological and philosophical inquiry, not modern astrophysics.'
  },
  {
    id: 'vArP8eE0ROU',
    start: 0,
    label: 'INTERDISCIPLINARY INQUIRY • HINDI',
    title: 'Sandhyopāsanā: Saṃskāra, Brain Development & Modern Science',
    summary: 'A Hindi lecture asking how the multi-component discipline of Sandhyopāsanā — including prāṇāyāma, Gāyatrī-japa, attention, imagery, meaning, and daily routine — might be studied scientifically without presuming benefit in advance.'
  },
  {
    id: 'CTgAsLs4IUY',
    start: 0,
    label: 'INTERDISCIPLINARY INQUIRY',
    title: 'Indian Knowledge Systems & New Directions for Neuroscience',
    summary: 'A research agenda for long-duration expertise in Vedic recitation, Sanskrit and Avadhāna, with interpretation, hypotheses and evidence kept distinct.'
  },
  {
    id: '_U0YB0YVWxI',
    start: 214,
    label: 'INTERDISCIPLINARY INQUIRY',
    title: 'Pitṛ-ṛṇa: Memory, Ancestry & Identity',
    summary: 'An interdisciplinary reflection on ancestry, remembrance, gratitude, ritual, and memory, while distinguishing traditional meanings from scientific explanation.'
  },
  {
    id: 'QsLBK1qPCPg',
    start: 517,
    label: 'INTERDISCIPLINARY INQUIRY',
    title: 'Agni: Symbolism, Experience & Questions About Attention',
    summary: 'An exploratory conversation about fire, embodied experience, attention, symbolism, and the limits of neuroscientific analogy.'
  },
  {
    id: 'nTCykV_86Mo',
    start: 153,
    label: 'INTERDISCIPLINARY INQUIRY',
    title: 'Arjuna’s Crisis: Perspective, Cognition & Reframing',
    summary: 'A psychology- and cognition-oriented discussion of Arjuna’s crisis before the war, using the Bhagavad Gītā to examine confusion, perspective, duty, and cognitive reframing.'
  }
];

const traditionHighlights = [
  {
    id: 'AxObzgp-WBw',
    start: 19,
    title: 'What Is Hindu Sanātanī Saṃskṛti?',
    summary: 'What is Hindu culture? Dharma, karma, rebirth, āśrama, and the Hindu way of life — presented in Hindi, Sanskrit, and English.',
    versions: [
      { label: 'हिन्दी — हिंदी में देखें', id: '1Slii7rgPSI', start: 0 },
      { label: 'संस्कृतम् — संस्कृते पश्यतु', id: 'AxObzgp-WBw', start: 19 },
      { label: 'English — Watch in English', id: 'hfvkAeV5whc', start: 0 }
    ]
  }
];

const traditionLinks = [
  ['Purāṇa, Itihāsa & Sacred Narratives','Vishnu Purana','Purāṇic teaching, sacred narratives, cosmology, and traditional interpretation.'],
  ['Festivals, Vrata & Hindu Practice','Janmashtami','Festival talks, vrata, pūjā, observance, and lived Hindu practice.'],
  ['Pitṛpakṣa, Śrāddha & Ancestor Traditions','Pitru Shraddha','Ancestor remembrance, śrāddha, tarpaṇa, Mahālaya, and related scriptural traditions.'],
  ['Gāyatrī, Sandhyā & Mantra Practice','Gayatri Sandhya','Gāyatrī, Sandhyopāsanā, mantra, recitation, and contemplative practice.'],
  ['Sanskrit Recitation & Cultural Learning','Sanskrit','Sanskrit recitation, verses, traditional learning, and cultural education.']
];

const indexedTalks = [
{id:'nfW3JVCpf-4',title:'नाथ गीता | Nath Geeta from Lahore',summary:'1928 Bhagavad Gita in Hindi doha and chaupai · बचपन की मेरी गीता',category:'Remembrance',href:'#nath-geeta'},
{id:'nNKmduvx6YM',title:'पिताजी, फिर कभी काशी चलेंगे? | Remembering My Father',summary:'Smritisarita · स्मृतिसरिता · पितृस्मृतिः · Sanskrit poetry about Kashi, family and ancestors.',category:'Remembrance',href:'#smritisarita'},
{id:'4b92-mWLjV4',title:'Stroke: causes, acute treatment and TIA',summary:'Sanskrit / Hindi public education about stroke and transient ischemic attack.',category:'Brain health & neurology',href:'/neurology-in-sanskrit'},
{id:'o3bmPIIzE8c',title:'Introduction to neurology in Sanskrit and Hindi',summary:'Science beyond language barriers; introduction to the lecture series.',category:'Brain health & neurology',href:'/neurology-in-sanskrit'},
{id:'XkEqWuym3dc',title:'Introducing IvyPandit',summary:'The platform mission and approach to learning.',category:'Start learning',href:'/learn/introducing-ivypandit'},
...featuredAcademic.map(t=>({...t,category:'Interdisciplinary research'})),
...featuredInquiry.map(t=>({...t,category:'Tradition meets science'})),
...traditionHighlights.flatMap(t=>t.versions.map(v=>({id:v.id,start:v.start,title:t.title+' — '+v.label,summary:t.summary,category:'Sanskrit & traditional learning',href:'/learn/hindu-culture'}))),
{id:'rPBlo-pRmKE',title:'Maṅgalācaraṇa: why begin with an auspicious invocation?',summary:'Nyāya and classical Sanskrit scholarly tradition; Hindi lecture.',category:'Sanskrit & traditional learning'}
];
export default function Videos(){return <>
  <style>{`
    @media print {
      .topbar, .header { display: none !important; }
      .pageHero { break-after: avoid; }
      .videoCard, .panel, .callout, .talkGrid { break-inside: avoid; }
    }
  `}</style>

  <section className="pageHero inquiryHero" style={{padding:'54px 22px'}}>
    <div className="eyebrow">IvyPandit Learning</div>
    <h1>Watch, learn & explore</h1>
    <p>Three clearly marked pathways: research and academic scholarship, interdisciplinary inquiry, and explicitly traditional Hindu learning.</p>
  </section>

  <main className="content"><section className="panel" style={{marginBottom:28}}><p className="kicker">Watch • Read • Continue</p><h2>Choose a section or a guided learning pathway</h2><nav className="videoDomainLinks" aria-label="Video categories"><a className="religiousTab" href="#tradition">Religious Study ↓</a><a className="scientificTab" href="#academic">Science & Research ↓</a><a className="inquiryTab" href="#inquiry">Interdisciplinary Inquiry ↓</a><a className="religiousTab" href="#smritisarita">Remembrance ↓</a><a className="religiousTab" href="#nath-geeta">Nath Geeta ↓</a></nav><p>Start with five introductory conversations, or join the current Devī Bhāgavata study. Full lectures and shorter discussions are clearly separated in the lesson guides.</p><div className="buttons"><a className="btn primary" href="/start-here">Start Here: 5 videos →</a><a className="btn secondary" href="/devi-bhagavata">Devī Bhāgavata: sequential study →</a></div></section><LectureSearch talks={indexedTalks}/><LearningCollections/>
    <section className="panel" style={{marginBottom:'34px',padding:'22px 26px'}}>
      <p className="kicker">Scholar & speaker</p>
      <h2 style={{marginBottom:'8px'}}>Nishant K. Mishra, MD, PhD</h2>
      <p style={{margin:'0'}}>Physician-scientist • Neurologist • Neuroscience researcher • Student of Sanskrit and Indian Knowledge Systems</p>
    </section>

    <section id="nath-geeta" className="panel" style={{marginBottom:40,scrollMarginTop:110}} aria-labelledby="nath-heading">
      <p className="kicker">Family collection · Lahore, 1928</p>
      <h2 id="nath-heading"><span lang="hi">नाथ गीता | बचपन की मेरी गीता</span> · Nath Geeta from Lahore</h2>
      <div className="twoCol">
        <a className="linkedCard" href="https://www.youtube.com/watch?v=nfW3JVCpf-4&amp;list=PLBPU3WprzNgQ" target="_blank" rel="noopener noreferrer">
          <img src="/images/nath-geeta-1928.jpg" alt="Front cover of my grandfather’s Nath Geeta, Lahore, 1928" loading="lazy" style={{display:'block',width:'100%',height:340,objectFit:'contain',borderRadius:12,marginBottom:12}} />
          <span className="textLink">Begin with the introduction and chapters 1–2 →</span>
        </a>
        <div>
          <p lang="hi">लाहौर में १९२८ में छपी यह नाथ गीता मेरे दादाजी की थी। बचपन में मैंने इसी पुस्तक में श्रीकृष्ण और अर्जुन का संवाद दोहों और चौपाइयों में पढ़ा था। आज जब उसी प्रति से फिर पाठ करता हूँ, तो उन पंक्तियों की लय मुझे अपने बचपन में लौटा ले जाती है।</p>
          <p>My grandfather’s copy of the Nath Geeta was printed in Lahore in 1928. As a child, I read the dialogue between Krishna and Arjuna in the Hindi verse forms called <em>doha</em> and <em>chaupai</em>. Reading aloud from those same pages today, I hear the rhythms of my childhood.</p>
          <a className="btn primary" href="https://www.youtube.com/playlist?list=PLBPU3WprzNgQ" target="_blank" rel="noopener noreferrer">Watch the full Nath Geeta playlist →</a>
        </div>
      </div>
    </section>
    <section id="smritisarita" className="panel" style={{marginBottom:40,scrollMarginTop:110}} aria-labelledby="memory-heading">
      <p className="kicker">Remembrance · Sanskrit poetry</p>
      <h2 id="memory-heading"><span lang="sa">स्मृतिसरिता</span> | Remembering My Father and Ancestors</h2>
      <div className="twoCol">
        <a href="https://www.youtube.com/watch?v=nNKmduvx6YM" className="linkedCard" target="_blank" rel="noopener noreferrer">
          <img src="https://i.ytimg.com/vi/nNKmduvx6YM/hqdefault.jpg" alt="" loading="lazy" style={{width:'100%',aspectRatio:'16/9',objectFit:'cover',borderRadius:12}} />
          <h3 lang="hi">पिताजी, फिर कभी काशी चलेंगे?</h3>
          <span className="textLink">Watch the birthday tribute →</span>
        </a>
        <div>
          <h3>“Papa, will we go to Kashi again?”</h3>
          <p>In this Sanskrit poem for my father’s birthday, I return to a journey we made together to Kashi. I remember his daily prayers and the lessons he passed on from his own father.</p>
          <p lang="hi">पिताजी की स्मृतियों से आरम्भ होकर यह काव्ययात्रा उन पुरखों तक पहुँचती है जिनके नाम भी अब हमें याद नहीं।</p>
          <a className="btn primary" href="https://www.youtube.com/playlist?list=PLbVGDWt8rSLE" target="_blank" rel="noopener noreferrer">Explore the Remembrance playlist →</a>
        </div>
      </div>
    </section>
    <section className="featuredTalks" style={{marginTop:'0',marginBottom:'52px'}}>
      <div className="sectionHeaderRow"><div><p className="kicker">Start here • Platform launch</p><h2 className="sectionTitle">Introducing IvyPandit</h2></div><a className="textLink" href="https://www.youtube.com/watch?v=XkEqWuym3dc" target="_blank" rel="noopener noreferrer">Watch on YouTube →</a></div>
      <div className="talkGrid">
        <div className="videoEmbed"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/XkEqWuym3dc" title="Introducing IvyPandit — platform launch video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe></div>
        <div className="talkCopy"><span className="label">PLATFORM LAUNCH</span><h3>Why IvyPandit?</h3><p>This launch video introduces the purpose of the platform and the kind of conversation IvyPandit is trying to build across Sanskrit, Indian Knowledge Systems, neuroscience, medicine, and public scholarship.</p><p>Watch this first for the clearest overview of the platform&apos;s mission, method, and invitation to scholars, learners, scientists, and communities.</p><a className="textLink" href="/about">About the platform →</a><br/><a className="textLink" href="/editorial-policy">Editorial & Evidence Policy →</a></div>
      </div>
    </section>

    <section id="academic" className="videoDomain scientificDomain">
      <p className="kicker">Science & Research • Evidence & Clinical Work</p>
      <h2 className="sectionTitle">Clinical neuroscience, publications & evidence</h2>
      <p>Begin with the scientific record, clinical research and evidence reviews. Research proposals and conversations prompted by classical texts are labeled separately under Interdisciplinary Inquiry below.</p>
      <section className="panel" style={{marginBottom:28,padding:24}}><p className="kicker">New lecture series • December 7, 2026 • Science &amp; Research</p><h2 className="sectionTitle" lang="sa">तन्त्रिकाविज्ञानम् — संस्कृत-हिन्दी-व्याख्यानमाला</h2><h3>Neurology in Sanskrit &amp; Hindi</h3><p>Explore modern clinical neurology in Sanskrit and Hindi. Begin with the introductory lecture.</p><a className="btn primary" href="/neurology-in-sanskrit">Explore the lecture series →</a> <a className="textLink" href="https://www.youtube.com/watch?v=o3bmPIIzE8c" target="_blank" rel="noopener noreferrer">Watch lecture 1 ▷</a></section>
      <div className="resourceGrid">
        <a className="panel linkedCard" href="/research"><span className="label">Scientific work</span><h3>Neuroscience & Medicine</h3><p>Stroke, reperfusion, neuroimaging, post-stroke epilepsy, cognition and language.</p><span>Explore scientific work →</span></a>
        <a className="panel linkedCard" href="/publications"><span className="label">Scientific publications</span><h3>Read the papers</h3><p>Published studies and reviews with links to their journal sources.</p><span>View publications →</span></a>
        <a className="panel linkedCard" href="/evidence"><span className="label">Evidence reviews</span><h3>Examine the evidence</h3><p>Annotated literature, methods, limitations and the strength of support for a claim.</p><span>Open evidence library →</span></a>
      </div>
    </section>

    <section id="inquiry" className="videoDomain inquiryDomain" style={{marginTop:'54px'}}>
      <p className="kicker">Interdisciplinary Inquiry • Hypotheses & Interpretation</p>
      <h2 className="sectionTitle">Classical sources as questions, not shortcuts to evidence</h2>
      <p>These talks are exploratory and hypothesis-generating. They place Sanskrit texts, Indian Knowledge Systems, cultural practices, psychology, and neuroscience in conversation while keeping textual interpretation, analogy, research questions, and established scientific evidence distinct.</p>

      <div className="sectionHeaderRow" style={{marginTop:'30px'}}>
        <div><p className="kicker">Selected talks</p><h2 className="sectionTitle">Interdisciplinary exploration</h2></div>
        <a className="textLink" href="https://www.youtube.com/@IvyPandit/videos" target="_blank" rel="noopener noreferrer">View all talks →</a>
      </div>
      <div className="curatedVideoGrid">
        {[...featuredAcademic,...featuredInquiry].map((talk)=><a key={talk.id} className="videoCard" href={`https://www.youtube.com/watch?v=${talk.id}${talk.start ? `&t=${talk.start}s` : ''}`} target="_blank" rel="noopener noreferrer"><img src={`https://i.ytimg.com/vi/${talk.id}/hqdefault.jpg`} alt={talk.title} loading="lazy"/><div><span className="label">{talk.label}</span><h2>{talk.title}</h2><p>{talk.summary}</p><strong>Watch on YouTube →</strong></div></a>)}
      </div>
    </section>

    <section id="tradition" className="videoDomain religiousDomain" style={{marginTop:'58px'}}>
      <p className="kicker">Religious Study • Tradition / Śāstra / Culture</p>
      <h2 className="sectionTitle">Hindu traditions, Purāṇa, ritual, festivals, recitation & lived practice</h2>
      <p>This collection is explicitly traditional and cultural. It includes discussions of Hindu identity and saṃskṛti, Purāṇic and scriptural themes, vrata and festivals, ancestral traditions, mantra, Sandhyā, Sanskrit recitation, and lived Hindu practice.</p>

      <div className="talkGrid" style={{marginBottom:'32px'}}>
        <div className="videoEmbed"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/rPBlo-pRmKE" title="मङ्गलाचरण क्यों करते हैं?" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe></div>
        <div className="talkCopy"><span className="label">NEW LECTURE • NYĀYA / ŚĀSTRA • HINDI • 1 HR 28 MIN</span><h3>मङ्गलाचरण क्यों करते हैं? कार्य की समाप्ति या विघ्नों का नाश?</h3><p>Why do we begin scholarly works with an auspicious invocation? This lecture examines Maṅgalavāda, the three forms of maṅgalācaraṇa, Nyāya causal reasoning, Bāṇabhaṭṭa’s Kādambarī, and the distinction between completing a work and removing obstacles to its completion.</p><p>Published 23 November 2026.</p><a className="textLink" href="https://www.youtube.com/watch?v=rPBlo-pRmKE" target="_blank" rel="noopener noreferrer">Watch on YouTube →</a></div>
      </div>

      <div className="curatedVideoGrid" style={{marginBottom:'32px'}}>
        {traditionHighlights.map((talk)=><div key={talk.id} className="videoCard"><a href={`https://www.youtube.com/watch?v=${talk.id}&t=${talk.start}s`} target="_blank" rel="noopener noreferrer"><img src={`https://i.ytimg.com/vi/${talk.id}/hqdefault.jpg`} alt={talk.title} loading="lazy"/></a><div><span className="label">TRADITION / ŚĀSTRA / CULTURE</span><h2>{talk.title}</h2><p>{talk.summary}</p><div className="buttons" style={{marginTop:'16px',flexWrap:'wrap'}}>{talk.versions.map((version)=><a key={version.id} className="btn secondary" href={`https://www.youtube.com/watch?v=${version.id}${version.start ? `&t=${version.start}s` : ''}`} target="_blank" rel="noopener noreferrer">{version.label}</a>)}</div></div></div>)}
      </div>

      <div className="resourceGrid">
        {traditionLinks.map(([title,query,desc])=><a key={title} className="panel linkedCard" href={`https://www.youtube.com/@IvyPandit/search?query=${encodeURIComponent(query)}`} target="_blank" rel="noopener noreferrer"><h2>{title}</h2><p>{desc}</p><span>Browse related IvyPandit videos →</span></a>)}
      </div>
    </section>

    <section className="missionBox" style={{marginTop:'44px'}}>
      <h2>Explore the full IvyPandit channel</h2>
      <p>New lectures, shorter reflections, research discussions, Sanskrit and IKS material, and traditional Hindu cultural content continue to be added.</p>
      <div className="buttons"><a className="btn secondary" href="https://www.youtube.com/@IvyPandit" target="_blank" rel="noopener noreferrer">YouTube @IvyPandit</a><a className="btn secondary" href="https://www.youtube.com/@IvyPandit/videos" target="_blank" rel="noopener noreferrer">All Videos</a></div>
    </section>

    <AudienceNewsletter/>
    <section className="twoCol" style={{marginTop:'36px'}}>
      <div className="panel"><h2>Follow IvyPandit</h2><p><a className="textLink" href="https://www.linkedin.com/in/ivypandit/" target="_blank" rel="noopener noreferrer">LinkedIn →</a><br/><a className="textLink" href="https://x.com/IvyPandit" target="_blank" rel="noopener noreferrer">X / Twitter →</a><br/><a className="textLink" href="https://www.youtube.com/@IvyPandit" target="_blank" rel="noopener noreferrer">YouTube →</a></p></div>
      <div className="panel"><h2>Invite Dr. Nishant K. Mishra for a Lecture</h2><p>Selected IvyPandit themes can be developed into live or virtual lectures for universities, Sanskrit institutions, temples, professional organizations, conferences, and community audiences. Talks can be delivered in English, Hindi, or Sanskrit and adapted to the audience.</p><a className="textLink" href="/speaking">View speaking topics →</a></div>
    </section>

    <section className="contactInvitation"><div><p className="kicker">Invite • Collaborate • Discuss</p><h2>Scholar, scientist, practitioner, or organizer?</h2><p>Write if a lecture connects with your textual expertise, research, institution, or community program.</p></div><div className="contactActions"><a className="btn secondary" href="/speaking">Speaking topics</a><a className="btn secondary" href="/collaborate">Collaborate</a><a className="btn secondary" href="mailto:nishant.mishra@ivypandit.com">nishant.mishra@ivypandit.com</a></div></section>
  </main>
</>}