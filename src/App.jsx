import React, { useState } from 'react';

const photos = {
  hero: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1900&q=85',
  about: 'https://xtratheme.com/elementor/construction-2/wp-content/uploads/sites/41/2020/01/about-company.jpg',
  building: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  road: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80',
  maintenance: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  process: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80'
};

const services = [
  { title: 'Building', image: photos.building, text: 'We create strong, modern spaces designed around the way you live and work.' },
  { title: 'Road Construction', image: photos.road, text: 'Reliable road construction with careful planning and quality materials.' },
  { title: 'Maintenance', image: photos.maintenance, text: 'Keep every part of your property safe, efficient and in great condition.' }
];

const projects = [
  ['Riverview Green Building', 'Building, Road Construction', 'photo-1486406146926-c627a92ad1ab'],
  ['The Langham Hotel', 'Building, Construction', 'photo-1600607687939-ce8a6c25118c'],
  ['Villa Rustica Renovation', 'Construction, Road Construction', 'photo-1600585154340-be6161a56a0c'],
  ['Land Rustica Renovation', 'Building, Maintenance', 'photo-1600566753086-00f18fb6b3ea'],
  ['Kitchen And Living Room', 'Architecture, Building', 'photo-1600210492486-724fe5c67fb0'],
  ['House Under The Palms', 'Construction, Road Construction', 'photo-1600607687920-4e2a09cf159d'],
  ['Green House', 'Construction, Road Construction', 'photo-1510798831971-661eb04b3739'],
  ['Inside Renovation', 'Construction, Building', 'photo-1504307651254-35680f356dfd']
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [sent, setSent] = useState(false);
  const slides = [
    { tag: 'NEW PROJECTS', title: "Don't get framed by the competition,", strong: 'trust our solid reputation.' },
    { tag: 'BUILT TO LAST', title: "We'll get it done,", strong: 'like us there are none.' },
    { tag: 'OUR PROMISE', title: 'Committed to superior', strong: 'quality and results.' }
  ];
  const goTo = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return <>
    <div className="topbar"><div className="container topbar-inner"><span>Limited time offer: quality construction at the right price</span><span>Have any questions? Call us <b>+91 6383560226</b></span></div></div>
    <header className="header"><div className="container nav-wrap">
      <a className="logo" href="#home"><span className="logo-mark">B</span><span>BUILD<span className="yellow">PRO</span><small>CONSTRUCTION COMPANY</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
      <nav className={menuOpen ? 'nav-links show' : 'nav-links'}>
        {['Home','About','Services','Projects','FAQ','Contact'].map((item) => <button key={item} onClick={() => goTo(item === 'Home' ? 'home' : item.toLowerCase())}>{item}</button>)}
        <button className="nav-cta" onClick={() => goTo('quote')}>Free Consultation</button>
      </nav>
    </div></header>

    <main>
      <section className="hero" id="home" style={{backgroundImage: `linear-gradient(90deg,rgba(12,18,24,.82),rgba(12,18,24,.30)),url(${photos.hero})`}}>
        <div className="container hero-content"><div className="hero-copy"><span className="eyebrow">{slides[slide].tag}</span><h1>{slides[slide].title}<br/><span>{slides[slide].strong}</span></h1><p>Building your ideas into spaces that inspire. Quality, safety and trust in every project.</p><div className="hero-actions"><button className="btn yellow-btn" onClick={() => goTo('services')}>OUR SERVICES <span>→</span></button><button className="video-link" onClick={() => goTo('about')}><span className="play">▶</span> Why choose us?</button></div></div>
          <div className="slider-controls"><button onClick={() => setSlide((slide + slides.length - 1) % slides.length)}>←</button><span>0{slide + 1} / 0{slides.length}</span><button onClick={() => setSlide((slide + 1) % slides.length)}>→</button></div>
        </div>
      </section>

      <section className="features section-pad"><div className="container feature-layout"><div className="feature-heading"><span className="eyebrow dark">FEATURES AT A GLANCE</span><h2>We know what<br/>your needs are</h2><p>We bring experience, smart planning and skilled people together to make every project a success.</p></div>
        <div className="feature-card"><div className="feature-icon">⌂</div><h3>Building Engineering</h3><p>A Building Engineer is an expert in the design, construction, assessment and maintenance of the built environment.</p><a href="#services">Learn More →</a></div>
        <div className="feature-card"><div className="feature-icon">✚</div><h3>Safety First</h3><p>We put people first with safe working practices, careful supervision and responsible project management.</p><a href="#services">Learn More →</a></div>
        <div className="feature-card"><div className="feature-icon">▰</div><h3>Road Construction</h3><p>From a stable base to the finished surface, we build durable roads with attention to every detail.</p><a href="#services">Learn More →</a></div></div></section>

      <section className="about section-pad" id="about"><div className="container about-grid"><div className="about-image"><img src={photos.about} alt="Construction professionals reviewing plans"/><div className="experience"><strong>15+</strong><span>YEARS OF<br/>EXPERIENCE</span></div></div><div className="about-copy"><span className="eyebrow dark">ABOUT</span><h2>ABOUT OUR COMPANY</h2><h3>Always dedicated<br/>and devoted</h3><p>We turn ideas and visions into winning projects. Our team combines practical experience, modern methods and dependable materials to deliver results that stand the test of time.</p><ul className="check-list"><li>Excellent engineering</li><li>Modern &amp; up to date</li><li>Grade #1 materials</li><li>Structures with long life</li></ul><button className="btn dark-btn" onClick={() => goTo('contact')}>MORE ABOUT US <span>→</span></button></div></div></section>

      <section className="services section-pad" id="services"><div className="container"><div className="section-title"><span className="eyebrow dark">SERVICES</span><h2>Our construction services</h2><p>Practical solutions for projects of every size.</p></div><div className="service-grid">{services.map((service, i) => <article className="service-card" key={service.title}><div className="service-img"><img src={service.image} alt={service.title}/><span>0{i + 1}</span></div><div className="service-body"><h3>{service.title}</h3><p>{service.text}</p><a href="#quote">Read More →</a></div></article>)}</div></div></section>

      <section className="callout"><div className="container callout-inner"><div><span className="eyebrow">LET'S BUILD TOGETHER</span><h2>Building a dream shouldn't<br/>be a nightmare!</h2><p>We transform your ideas and visions into winning projects.</p></div><button className="btn yellow-btn" onClick={() => goTo('quote')}>FREE CONSULTATION <span>→</span></button></div></section>

      <section className="process section-pad"><div className="container process-grid"><div className="process-copy"><span className="eyebrow dark">HOW?</span><h2>PROCESS OF CONSTRUCTION</h2><h3>How it works<br/>in construction?</h3><p>Clear communication and a well-planned process help us deliver your project with confidence.</p><div className="steps"><div><b>01</b><span><strong>Agency / Bidding</strong><small>We review your requirements, plans and budget.</small></span></div><div><b>02</b><span><strong>Construction</strong><small>Our team coordinates the work and keeps you informed.</small></span></div><div><b>03</b><span><strong>Project Execution</strong><small>We complete the project and prepare it for handover.</small></span></div></div></div><div className="process-image"><img src={photos.process} alt="Construction work in progress"/><div className="image-note">PLANNED WITH CARE<br/><b>BUILT WITH QUALITY</b></div></div></div></section>

      <section className="projects section-pad" id="projects"><div className="container"><div className="section-title"><span className="eyebrow dark">WE ARE PROFESSIONAL</span><h2>Our latest projects</h2></div><div className="project-grid">{projects.map((project, i) => <article className="project-card" key={project[0]}><img src={`https://images.unsplash.com/${project[2]}?auto=format&fit=crop&w=800&q=80`} alt={project[0]}/><div className="project-overlay"><span>{project[1]}</span><h3>{project[0]}</h3><a href="#quote">View project ↗</a></div></article>)}</div></div></section>

      <section className="quote section-pad" id="quote"><div className="container quote-grid"><div className="quote-copy"><span className="eyebrow dark">QUOTE</span><h2>INTERESTED IN CONSTRUCTION?</h2><h3>Request a free<br/>and fair quote</h3><p>Tell us a little about your project. Our team will get back to you to discuss the next steps.</p><div className="quote-points"><span>✓ No obligation</span><span>✓ Clear estimates</span><span>✓ Expert advice</span></div></div><form className="quote-form" onSubmit={(e) => {e.preventDefault(); setSent(true);}}><div className="form-row"><label>Your Name *<input required placeholder="Your name"/></label><label>Your Email *<input type="email" required placeholder="Your email"/></label></div><div className="form-row"><label>Subject<input placeholder="Project subject"/></label><label>Department<select defaultValue=""><option value="" disabled>Select department</option><option>Building</option><option>Road Construction</option><option>Maintenance</option></select></label></div><label>Your Message<textarea rows="4" placeholder="Tell us about your project"/></label><button className="btn yellow-btn" type="submit">SEND REQUEST <span>→</span></button>{sent && <p className="success">Thank you! Your request has been received.</p>}</form></div></section>

      <section className="testimonials section-pad" id="faq"><div className="container"><div className="section-title"><span className="eyebrow dark">TESTIMONIALS</span><h2>Our happy customers</h2><p>See what our happy clients say about working with us.</p></div><div className="testimonial-grid"><article><div className="quote-mark">“</div><p>Great experience! The team made the whole process easy, listened to what we wanted and delivered excellent work.</p><strong>Richard Dowson</strong><small>HOMEOWNER</small></article><article><div className="quote-mark">“</div><p>It means a great deal to work with a team that comes prepared, communicates clearly and solves problems with a smile.</p><strong>Lisa Jordan</strong><small>PROJECT CLIENT</small></article><article><div className="quote-mark">“</div><p>The project managers and their support team are reliable professionals. I would happily work with them again.</p><strong>Michael Anderson</strong><small>BUSINESS OWNER</small></article></div></div></section>

      <section className="partners"><div className="container partner-row"><span>BUILDING TRUST WITH</span><b>◈ CONSTRUCT</b><b>▦ ARCHITECT</b><b>◉ BUILDERS</b><b>▧ URBAN</b><b>◇ STRUCTURE</b></div></section>
    </main>
    <footer id="contact"><div className="container footer-grid"><div><a className="logo footer-logo" href="#home"><span className="logo-mark">B</span><span>BUILD<span className="yellow">PRO</span><small>CONSTRUCTION COMPANY</small></span></a><p>We build with purpose, care and commitment to quality. Your project is in good hands.</p></div><div><h3>Quick Links</h3><a href="#about">About Us</a><a href="#services">Our Services</a><a href="#projects">Our Projects</a><a href="#quote">Get a Quote</a></div><div><h3>Contact Us</h3><p>17 shanmugam road<br/> tambaram, chennai-600 059</p><p>+91 6383560226<br/>venkat17092003@gmail.com</p></div><div><h3>Working Hours</h3><p>Monday - Friday<br/>8:00 AM - 6:00 PM</p><p>Saturday<br/>9:00 AM - 2:00 PM</p></div></div><div className="copyright"><div className="container">© 2026 BuildPro. All rights reserved. <a href="#home">Back to top ↑</a></div></div></footer>
  </>;
}

export default App;
