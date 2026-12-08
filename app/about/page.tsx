import Link from 'next/link';

export default function About(){return <>
  <section className="pageHero"><div className="eyebrow">About the platform</div><h1>About IvyPandit</h1><p>An independent scholarly and educational platform built around respect for tradition, curiosity, scientific rigor, and public access to knowledge.</p></section>
  <main className="content">
    <div className="twoCol">
      <section className="panel"><h2>Why IvyPandit exists</h2><p>IvyPandit seeks to create serious dialogue between Sanskrit scholarship, Indian Knowledge Systems, contemporary science, medicine, humanities, and public education.</p><p>It is not designed to prove predetermined claims. It is designed to make sources visible, questions sharper, evidence clearer, and interdisciplinary conversations easier.</p><p className="quoteBlock">परम्परा • जिज्ञासा • अनुसन्धानम्<br/><small>Tradition • Curiosity • Inquiry</small></p></section>
      <section className="panel"><h2>Built to grow beyond one person</h2><p>IvyPandit begins with the scholarship, teaching, and curation of its founder, but its long-term purpose is broader: a useful platform where colleagues can contribute perspectives, resources, criticism, scholarship, and dialogue.</p><p>Public material is intended to remain transparent about authorship, evidence status, uncertainty, and editorial responsibility.</p><Link className="textLink" href="/editorial-policy">Read the Editorial & Evidence Policy →</Link></section>
    </div>

    <section className="featuredTalks" style={{marginTop:'34px',marginBottom:'38px'}}>
      <div className="sectionHeaderRow"><div><p className="kicker">Platform launch</p><h2 className="sectionTitle">Why IvyPandit?</h2></div><a className="textLink" href="https://www.youtube.com/watch?v=XkEqWuym3dc" target="_blank" rel="noopener noreferrer">Watch on YouTube →</a></div>
      <div className="talkGrid">
        <div className="videoEmbed"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/XkEqWuym3dc" title="Introducing IvyPandit — platform launch video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe></div>
        <div className="talkCopy"><span className="label">INTRODUCING IVYPANDIT</span><h3>The idea behind the platform</h3><p>This launch video is a short introduction to why IvyPandit was created and how it approaches the meeting point of Sanskrit, Indian Knowledge Systems, neuroscience, medicine, and public scholarship.</p><p>It also explains the central discipline of the project: respect the source, distinguish interpretation from hypothesis, and reserve scientific claims for what evidence can actually support.</p><Link className="textLink" href="/research">Explore scientific work →</Link><br/><Link className="textLink" href="/collaborate">Collaborate with IvyPandit →</Link></div>
      </div>
    </section>

    <section id="founder" className="twoCol" style={{marginTop:'28px',alignItems:'center'}}>
      <div><img className="photo" src="/images/nishant-varanasi-boat.jpeg" alt="Nishant K. Mishra in Varanasi" loading="lazy"/></div>
      <div className="panel">
        <p className="kicker">Founder and Academic Director • Independent platform</p>
        <h2>Nishant K. Mishra, MD, PhD</h2>
        <p>Dr. Nishant K. Mishra is a neurologist, physician-scientist, educator, and public scholar. His scientific work spans stroke, neuroimaging, post-stroke epilepsy, brain health, clinical research, cognition, language, and neuroplasticity.</p>
        <p>His work through IvyPandit reflects a longstanding interest in Sanskrit literature, Indian Knowledge Systems, multilingualism, and the question of how classical traditions and modern scientific inquiry can enter a disciplined conversation without collapsing one into the other.</p>
        <p><b>Founder’s note:</b> I am not presenting myself as a traditional Ācārya or Guru. I am a physician-scientist and a lifelong student of Sanskrit literature. IvyPandit is an attempt to learn publicly, ask serious questions, invite correction, and build useful bridges with humility.</p>
        <div className="buttons" style={{justifyContent:'flex-start'}}><Link className="btn primary" href="/research">Scientific Work</Link><Link className="btn secondary" href="/speaking">Lectures & Speaking</Link><a className="btn secondary" href="https://scholar.google.com/citations?user=1n2JUc8AAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a></div>
      </div>
    </section>

    <section className="panel" style={{marginTop:'28px'}}><h2>Editorial ethos</h2><p><b>Respect tradition. Encourage curiosity. Demand rigor.</b></p><p>Traditional sources deserve understanding in their own intellectual and historical contexts. Scientific claims deserve evidence. Hypotheses should be identified as hypotheses, interpretations as interpretations, and uncertainty should remain visible.</p><div className="buttons" style={{justifyContent:'flex-start'}}><Link className="btn secondary" href="/editorial-policy">Editorial Policy</Link><Link className="btn secondary" href="/collaborate">Collaborate</Link></div></section>

    <section className="missionBox"><h2>वसुधैव कुटुम्बकम्</h2><p>The world is one family. IvyPandit aims to make scholarship and inquiry useful across disciplines, communities, cultures, and generations.</p></section>
  <section className="panel upgradePanel"><p className="kicker">Professional journey</p><h2>International training and scholarship</h2><ol><li><b>India:</b> medical education and early clinical neurology training.</li><li><b>Lausanne, Switzerland:</b> training in stroke and behavioral neurology.</li><li><b>Glasgow, United Kingdom:</b> doctoral research on stroke and reperfusion.</li><li><b>United States:</b> regulatory science at FDA and neuroscience training at Stanford.</li><li><b>Yale and Veterans Affairs:</b> academic neurology, clinical stroke care, research and leadership.</li><li><b>IvyPandit:</b> independent public education and scholarly inquiry in Sanskrit, neuroscience and Indian Knowledge Systems.</li></ol><p>Professional affiliations are descriptive; IvyPandit is not endorsed by or operated on behalf of any institution.</p><div className="buttons"><Link className="btn primary" href="/publications">Scientific publications</Link><a className="btn secondary" href="https://scholar.google.com/citations?user=1n2JUc8AAAAJ&amp;hl=en">Google Scholar</a><Link className="btn secondary" href="/speaking/speaker-sheet">Printable professional biography</Link></div></section></main>
</>}
