import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Recycle,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'gallery' | 'contact' | 'privacy';

type Service = {
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  image: string;
  icon: LucideIcon;
};

const phone = '(602) 487-1886';
const phoneHref = 'tel:+16024871886';

const photos = {
  hero: 'https://images.pexels.com/photos/37322729/pexels-photo-37322729.jpeg?auto=compress&cs=tinysrgb&w=1800',
  moving: 'https://images.pexels.com/photos/5933476/pexels-photo-5933476.jpeg?auto=compress&cs=tinysrgb&w=1200',
  sofa: 'https://images.pexels.com/photos/7464712/pexels-photo-7464712.jpeg?auto=compress&cs=tinysrgb&w=1200',
  boxes: 'https://images.pexels.com/photos/7464673/pexels-photo-7464673.jpeg?auto=compress&cs=tinysrgb&w=1200',
  van: 'https://images.pexels.com/photos/7464723/pexels-photo-7464723.jpeg?auto=compress&cs=tinysrgb&w=1200',
  indoors: 'https://images.pexels.com/photos/4568706/pexels-photo-4568706.jpeg?auto=compress&cs=tinysrgb&w=1200',
  greenSofa: 'https://images.pexels.com/photos/7464722/pexels-photo-7464722.jpeg?auto=compress&cs=tinysrgb&w=1200',
  truck: 'https://images.pexels.com/photos/27508769/pexels-photo-27508769.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

const services: Service[] = [
  {
    title: 'Junk Removal',
    eyebrow: 'Clear the clutter',
    description: 'Take back your space with straightforward removal for unwanted household and commercial items.',
    detail: 'From a single bulky item to a full pile of unwanted belongings, we help clear usable space and haul items away from your property.',
    image: photos.sofa,
    icon: Recycle,
  },
  {
    title: 'Trash Hauling',
    eyebrow: 'Move it out',
    description: 'Practical hauling support for accumulated trash, unwanted waste, and cleanup projects.',
    detail: 'Keep your property moving forward with hauling help for unwanted trash and accumulated waste that needs to leave the site.',
    image: photos.truck,
    icon: Truck,
  },
  {
    title: 'Property Cleanouts',
    eyebrow: 'Make room again',
    description: 'Clear clutter, belongings, and miscellaneous items from homes, rentals, and other properties.',
    detail: 'We can help you work through a property cleanout by removing unwanted belongings, clutter, and miscellaneous items from the space.',
    image: photos.boxes,
    icon: Sparkles,
  },
  {
    title: 'Furniture Delivery',
    eyebrow: 'Get it there',
    description: 'A helping hand for getting furniture transported where it needs to go.',
    detail: 'When furniture needs to move, our team provides delivery support for customers who need items transported safely and efficiently.',
    image: photos.moving,
    icon: ArrowDownRight,
  },
  {
    title: 'Appliance Removal',
    eyebrow: 'Lift the heavy stuff',
    description: 'Remove unwanted household appliances and clear the way for what comes next.',
    detail: 'Make room for an upgrade or simply clear a space by arranging removal for unwanted household appliances.',
    image: photos.indoors,
    icon: Zap,
  },
  {
    title: 'Debris Removal',
    eyebrow: 'Finish clean',
    description: 'Clear and haul debris from properties, cleanups, and projects around the Phoenix area.',
    detail: 'Once the work is done, we can help clear and haul debris from properties and cleanup projects so your space feels finished.',
    image: photos.hero,
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: 'What areas do you serve?',
    answer: 'RDZ 5STAR Junk Removal LLC is based in Phoenix, Arizona. Call to discuss your location and the service you need.',
  },
  {
    question: 'What can I request a quote for?',
    answer: 'You can reach out about junk removal, trash hauling, property cleanouts, furniture delivery, appliance removal, or debris removal.',
  },
  {
    question: 'Do you work with residential and commercial customers?',
    answer: 'Yes. Contact the team with the details of your home, rental, business, or property project so we can discuss the next steps.',
  },
  {
    question: 'How do I get started?',
    answer: `Call ${phone} or send a request through the contact page. Tell us what needs to be moved or cleared, and we will discuss your service needs.`,
  },
];

const pageMeta: Record<Page, { title: string; description: string }> = {
  home: {
    title: 'Junk Removal & Hauling in Phoenix, AZ',
    description: 'RDZ 5STAR Junk Removal LLC helps Phoenix customers with junk removal, hauling, cleanouts, furniture delivery, appliances, and debris.',
  },
  about: {
    title: 'About RDZ 5STAR Junk Removal LLC',
    description: 'Learn about RDZ 5STAR Junk Removal LLC, a Phoenix junk removal and hauling service focused on clearing spaces and moving items out.',
  },
  services: {
    title: 'Junk Removal Services in Phoenix, AZ',
    description: 'Explore junk removal, trash hauling, property cleanouts, furniture delivery, appliance removal, and debris removal from RDZ 5STAR.',
  },
  gallery: {
    title: 'Junk Removal & Hauling Gallery',
    description: 'Browse representative stock photography for junk removal, hauling, furniture delivery, and cleanout services in Phoenix.',
  },
  contact: {
    title: 'Contact RDZ 5STAR Junk Removal LLC',
    description: 'Contact RDZ 5STAR Junk Removal LLC in Phoenix, Arizona for your junk removal, hauling, cleanout, and delivery needs.',
  },
  privacy: {
    title: 'Privacy Policy | RDZ 5STAR Junk Removal LLC',
    description: 'Privacy information for visitors to the RDZ 5STAR Junk Removal LLC website.',
  },
};

function getPageFromPath(pathname: string): Page {
  const value = pathname.replace(/^\//, '').split('/')[0];
  return value === 'about' || value === 'services' || value === 'gallery' || value === 'contact' || value === 'privacy' ? value : 'home';
}

function App() {
  const [page, setPage] = useState<Page>(() => getPageFromPath(window.location.pathname));
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(() => setLoading(false), reduceMotion ? 100 : 900);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const onPopState = () => setPage(getPageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = `${pageMeta[page].title} | RDZ 5STAR`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', pageMeta[page].description);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
  }, [page]);

  const navigate = (target: Page) => {
    const path = target === 'home' ? '/' : `/${target}`;
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setPage(target);
  };

  return (
    <div className="app-shell">
      <PageLoader visible={loading} />
      <Header page={page} navigate={navigate} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <main className="page-transition" key={page}>
        {page === 'home' && <HomePage navigate={navigate} />}
        {page === 'about' && <AboutPage navigate={navigate} />}
        {page === 'services' && <ServicesPage navigate={navigate} />}
        {page === 'gallery' && <GalleryPage navigate={navigate} />}
        {page === 'contact' && <ContactPage />}
        {page === 'privacy' && <PrivacyPage />}
      </main>
      <Footer navigate={navigate} />
      <BackToTop />
    </div>
  );
}

function PageLoader({ visible }: { visible: boolean }) {
  return (
    <div className={`page-loader ${visible ? 'is-visible' : 'is-hidden'}`} aria-hidden={!visible}>
      <div className="loader-mark"><img src="/rdz-star-logo.svg" alt="" /></div>
      <div className="loader-line"><span /></div>
      <p>Making room for what matters</p>
    </div>
  );
}

function Header({
  page,
  navigate,
  mobileMenuOpen,
  setMobileMenuOpen,
}: {
  page: Page;
  navigate: (page: Page) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}) {
  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Gallery', value: 'gallery' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <header className="site-header">
      <div className="header-top"><a href={phoneHref}><Phone size={13} /> {phone}</a><span><MapPin size={13} /> Phoenix, Arizona</span></div>
      <div className="header-inner">
        <button className="brand" onClick={() => navigate('home')} aria-label="RDZ 5STAR home">
          <img src="/rdz-star-logo.svg" alt="RDZ 5STAR Junk Removal LLC" />
        </button>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <button className={page === item.value ? 'active' : ''} onClick={() => navigate(item.value)} key={item.value}>
              {item.label}
            </button>
          ))}
          <a className="mobile-call" href={phoneHref}><Phone size={16} /> Call {phone}</a>
        </nav>
        <a className="header-call" href={phoneHref}><Phone size={16} /> <span>Call Now</span></a>
        <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  const nav = (target: Page) => (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    navigate(target);
  };

  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <img src="/rdz-star-logo.svg" alt="RDZ 5STAR Junk Removal LLC" />
          <p>Clear space. Move forward. Professional junk removal and hauling support in Phoenix, Arizona.</p>
          <div className="footer-socials"><a href="#instagram" aria-label="Instagram"><Instagram size={17} /></a><a href="#facebook" aria-label="Facebook"><Facebook size={17} /></a></div>
        </div>
        <div className="footer-column"><h3>Explore</h3><button onClick={nav('home')}>Home</button><button onClick={nav('about')}>About</button><button onClick={nav('services')}>Services</button><button onClick={nav('gallery')}>Gallery</button><button onClick={nav('contact')}>Contact</button></div>
        <div className="footer-column"><h3>Services</h3>{services.slice(0, 5).map((service) => <button onClick={nav('services')} key={service.title}>{service.title}</button>)}</div>
        <div className="footer-column footer-contact"><h3>Reach out</h3><a href={phoneHref}><Phone size={16} /> {phone}</a><span><MapPin size={16} /> Phoenix, Arizona</span><button onClick={nav('contact')} className="footer-quote">Request a quote <ArrowUpRight size={15} /></button></div>
      </div>
      <div className="footer-bottom container"><span>© 2026 RDZ 5STAR Junk Removal LLC. All Rights Reserved.</span><div><button onClick={nav('privacy')}>Privacy Policy</button><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div></div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <button className={`back-to-top ${visible ? 'is-visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUpRight size={19} /></button>;
}

function HomePage({ navigate }: { navigate: (page: Page) => void }) {
  return <>
    <section className="hero-section">
      <span className="giant-word hero-word-left" aria-hidden="true">RDZ</span>
      <span className="giant-word hero-word-right" aria-hidden="true">5STAR</span>
      <div className="hero-stage">
        <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /> Phoenix, Arizona</span><p>Junk removal and hauling that helps Phoenix homes, properties, and projects move forward.</p><h1>Make space for <em>what matters.</em></h1><div className="hero-actions"><a className="button button-red" href={phoneHref}><Phone size={16} /> Call Now</a><button className="button button-light" onClick={() => navigate('contact')}>Request a Free Quote <ArrowRight size={16} /></button></div><a className="hero-phone" href={phoneHref}>{phone} <span>Speak with the team</span></a></div>
        <div className="hero-figure"><img src={photos.van} alt="Moving team beside a vehicle" /><div className="hero-note"><span>01 / 06</span><strong>Clear it. Load it. Done.</strong></div></div>
        <div className="hero-cards">{services.slice(0, 2).map((service) => <button className="hero-card" key={service.title} onClick={() => navigate('services')}><img src={service.image} alt="" /><small>{service.eyebrow}</small><strong>{service.title}</strong></button>)}</div>
      </div>
      <div className="hero-bottom"><span>Residential & commercial inquiries</span><span className="hero-bottom-line" /><span>Serving Phoenix, AZ</span></div>
    </section>
    <section className="services-preview section-pad"><div className="container"><SectionHeading eyebrow="What we do" title="Services built around" accent="your next step." copy="Pick the help you need. We will talk through the details and help you decide what comes next." /><div className="service-grid">{services.map((service, index) => <ServiceCard service={service} index={index} key={service.title} onClick={() => navigate('services')} />)}</div><div className="center-action"><button className="text-link" onClick={() => navigate('services')}>See all services <ArrowRight size={17} /></button></div></div></section>
    <section className="stats-strip container"><div><strong>06</strong><span>ways to<br />clear space</span></div><div><strong>PHX</strong><span>your local<br />service area</span></div><div><strong>01</strong><span>easy call<br />to get started</span></div><div><strong>NOW</strong><span>make room<br />for what matters</span></div></section>
    <section className="promo-grid container">
      <article className="promo-card">
        <img src={photos.moving} alt="Person loading furniture into a vehicle" loading="lazy" />
        <span className="giant-word" aria-hidden="true">move</span>
        <div className="promo-body"><span className="promo-tag"><Truck size={13} /> 01 / Move forward</span><h2>Big jobs.<br />Handled simply.</h2><p>Whether a single piece needs to go or a whole property needs clearing, start with one conversation and let the next step feel lighter.</p><ul><li><Check size={14} /> Six focused services</li><li><Check size={14} /> Phoenix-based service area</li><li><Check size={14} /> Clear, direct communication</li></ul><button className="promo-link" onClick={() => navigate('services')}>Explore services <ArrowRight size={16} /></button></div>
      </article>
      <article className="promo-card">
        <img src={photos.greenSofa} alt="Furniture being moved out of a home" loading="lazy" />
        <span className="giant-word" aria-hidden="true">clear</span>
        <div className="promo-body"><span className="promo-tag"><Sparkles size={13} /> Ready when you are</span><h2>Ready to clear<br />out your space?</h2><p>Tell us what needs to move, what needs to go, or what needs a fresh start.</p><button className="promo-link" onClick={() => navigate('contact')}>Start a conversation <ArrowRight size={16} /></button></div>
      </article>
    </section>
    <section className="intro-section container section-pad">
      <div className="intro-heading"><span className="eyebrow">The RDZ difference</span><h2>Less clutter.<br /><span>More possibility.</span></h2></div><div className="intro-copy"><p>From unwanted furniture and appliances to property cleanouts and debris, RDZ 5STAR helps you clear the way without the runaround.</p><button className="text-link" onClick={() => navigate('about')}>Get to know us <ArrowUpRight size={17} /></button></div>
    </section>
    <FAQSection />
  </>;
}

function SectionHeading({ eyebrow, title, accent, copy }: { eyebrow: string; title: string; accent: string; copy: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title} <br /><span>{accent}</span></h2></div><p>{copy}</p></div>;
}

function ServiceCard({ service, index, onClick }: { service: Service; index: number; onClick: () => void }) {
  const Icon = service.icon;
  return <article className="service-card" onClick={onClick} tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') onClick(); }}><div className="service-card-image"><img src={service.image} alt={`${service.title} service`} loading="lazy" /><span>0{index + 1}</span></div><div className="service-card-body"><div className="service-card-icon"><Icon size={18} /></div><span className="card-eyebrow">{service.eyebrow}</span><h3>{service.title}</h3><p>{service.description}</p><span className="card-link">Learn more <ArrowUpRight size={15} /></span></div></article>;
}

function AboutPage({ navigate }: { navigate: (page: Page) => void }) {
  return <><PageHero eyebrow="About the team" title={<>A clearer path<br /><em>starts here.</em></>} copy="RDZ 5STAR Junk Removal LLC is a Phoenix, Arizona hauling service focused on helping customers clear unwanted items, clutter, and project debris." image={photos.greenSofa} /><section className="container section-pad about-story"><div className="about-statement"><span className="eyebrow">Our approach</span><h2>Practical help for<br /><span>real-life spaces.</span></h2></div><div className="about-copy"><p>Spaces change. People move. Projects finish. We are here for the part that comes next: getting unwanted items out, making room, and helping you move forward with less in the way.</p><p>Our service is built around direct communication and a clear understanding of what your property needs, whether that is a single item, a cleanout, or a larger hauling project.</p><button className="button button-dark" onClick={() => navigate('contact')}>Contact our team <ArrowRight size={17} /></button></div></section><section className="about-image-band"><div className="container about-image-grid"><img src={photos.van} alt="Moving team beside a vehicle" loading="lazy" /><div className="about-side-note"><span className="eyebrow">Phoenix, AZ</span><h3>Room to breathe.<br /><span>Right where you are.</span></h3><p>Serving customers across the Phoenix area with removal, hauling, delivery, and cleanout support.</p></div></div></section><section className="container section-pad values-section"><SectionHeading eyebrow="Why RDZ 5STAR" title="A service experience" accent="without the extra noise." copy="You bring the project. We bring a focused way to talk through it and get moving." /><div className="value-grid"><ValueItem icon={CircleHelp} title="Start with a conversation" copy="Call or send a request with the details of your project." /><ValueItem icon={Truck} title="Choose the right service" copy="Talk through the items, property, or cleanup work that needs attention." /><ValueItem icon={Sparkles} title="Make room again" copy="Move ahead with a clearer space and a simpler next step." /></div></section><FAQSection /></>;
}

function ValueItem({ icon: Icon, title, copy }: { icon: LucideIcon; title: string; copy: string }) {
  return <div className="value-item"><div className="value-icon"><Icon size={20} /></div><h3>{title}</h3><p>{copy}</p></div>;
}

function PageHero({ eyebrow, title, copy, image }: { eyebrow: string; title: ReactNode; copy: string; image: string }) {
  return <section className="page-hero"><div className="page-hero-image" style={{ backgroundImage: `url(${image})` }} /><span className="giant-word" aria-hidden="true">RDZ 5STAR</span><div className="container page-hero-content"><span className="eyebrow light"><span className="eyebrow-dot" /> {eyebrow}</span><h1>{title}</h1><p>{copy}</p></div></section>;
}

function ServicesPage({ navigate }: { navigate: (page: Page) => void }) {
  return <><PageHero eyebrow="What we can take off your plate" title={<>Six ways to<br /><em>make room.</em></>} copy="From one unwanted item to a full property cleanout, choose the service that fits what your space needs next." image={photos.truck} /><section className="services-detail">{services.map((service, index) => <article className={`service-detail-row ${index % 2 ? 'reverse' : ''}`} key={service.title}><div className="service-detail-image"><img src={service.image} alt={`${service.title} in Phoenix`} loading="lazy" /><span className="detail-number">0{index + 1}</span></div><div className="service-detail-copy"><span className="eyebrow">{service.eyebrow}</span><h2>{service.title}</h2><p>{service.detail}</p><button className="text-link" onClick={() => navigate('contact')}>Request a quote <ArrowRight size={17} /></button></div></article>)}</section><section className="container callout-strip"><div><span className="eyebrow">Not sure where to start?</span><h2>Tell us what is in the way.</h2></div><button className="button button-red" onClick={() => navigate('contact')}>Contact the team <ArrowUpRight size={17} /></button></section><FAQSection /></>;
}

function GalleryPage({ navigate }: { navigate: (page: Page) => void }) {
  const galleryImages = [
    { src: photos.sofa, label: 'Furniture removal', size: 'tall' },
    { src: photos.truck, label: 'Hauling support', size: 'standard' },
    { src: photos.moving, label: 'Furniture delivery', size: 'standard' },
    { src: photos.boxes, label: 'Property cleanout', size: 'wide' },
    { src: photos.indoors, label: 'Appliance removal', size: 'standard' },
    { src: photos.greenSofa, label: 'Make room again', size: 'tall' },
  ];
  const [selected, setSelected] = useState<number | null>(null);
  return <><PageHero eyebrow="A look at the work" title={<>Space, made<br /><em>simpler.</em></>} copy="Representative stock photography showing the kinds of moving, removal, and hauling work we support. Actual project photos will be added as they become available." image={photos.moving} /><section className="container section-pad gallery-section"><div className="gallery-intro"><span className="eyebrow">Project moments</span><h2>Clear the old.<br /><span>Open the next.</span></h2><p>Browse a visual look at the spaces and items that can be part of your next project with RDZ 5STAR.</p></div><div className="gallery-grid">{galleryImages.map((item, index) => <button className={`gallery-item ${item.size}`} onClick={() => setSelected(index)} key={item.label}><img src={item.src} alt={item.label} loading="lazy" /><span className="gallery-caption"><small>Stock photography</small>{item.label}<ArrowUpRight size={17} /></span></button>)}</div><div className="gallery-note"><span><Sparkles size={18} /> Images shown are representative stock photography, not verified company projects.</span><button className="text-link" onClick={() => navigate('contact')}>Plan your project <ArrowRight size={17} /></button></div></section>{selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={galleryImages[selected].label} onClick={() => setSelected(null)}><button onClick={() => setSelected(null)} aria-label="Close image"><X size={22} /></button><img src={galleryImages[selected].src} alt={galleryImages[selected].label} onClick={(event) => event.stopPropagation()} /></div>}</>;
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };
  return <><PageHero eyebrow="Let’s talk about your space" title={<>Your next clear<br /><em>starts with a call.</em></>} copy="Tell us what needs to move, what needs to go, or what needs a fresh start. RDZ 5STAR is here to discuss your project in Phoenix, Arizona." image={photos.hero} /><section className="container contact-layout section-pad"><div className="contact-details"><span className="eyebrow">Contact details</span><h2>Let’s make room<br /><span>for what matters.</span></h2><p>For the quickest way to reach the team, call directly. You can also send a project request and include the details that will help us understand what you need.</p><a className="contact-phone" href={phoneHref}><span><Phone size={18} /></span>{phone}<ArrowUpRight size={18} /></a><div className="contact-fact"><MapPin size={18} /><div><strong>Based in</strong><span>Phoenix, Arizona</span></div></div><div className="contact-fact"><Clock3 size={18} /><div><strong>Best next step</strong><span>Call or send a quote request</span></div></div></div><form className="quote-form" onSubmit={handleSubmit}><div className="form-heading"><span className="eyebrow">Request a quote</span><h3>Tell us a little<br />about the job.</h3></div>{submitted ? <div className="success-state"><div className="success-icon"><Check size={24} /></div><h3>Thanks — we have your request.</h3><p>Your details are ready for the team. For the fastest conversation, call <a href={phoneHref}>{phone}</a>.</p><button className="text-link" type="button" onClick={() => setSubmitted(false)}>Send another request <ArrowRight size={17} /></button></div> : <><div className="form-grid"><label>Full name<input required name="name" type="text" placeholder="Your name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="(602) 000-0000" /></label></div><div className="form-grid"><label>Email address<input name="email" type="email" placeholder="you@example.com" /></label><label>Service needed<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label></div><label>Property location<input required name="location" type="text" placeholder="Phoenix, Arizona" /></label><label>Project details<textarea required name="details" rows={5} placeholder="What would you like help with?" /></label><label className="file-field">Optional photo upload<input name="photo" type="file" accept="image/*" /><span>Attach a photo if it helps explain the project.</span></label><button className="button button-red form-submit" type="submit">Request My Quote <ArrowUpRight size={17} /></button><p className="form-note">By submitting, you are asking the RDZ 5STAR team to review your project details. No payment is collected here.</p></>}</form></section><section className="map-section"><div className="container"><div className="map-heading"><div><span className="eyebrow">Service area</span><h2>Phoenix is<br /><span>where we start.</span></h2></div><p>Use the map to explore the Phoenix, Arizona area. Call to discuss your exact service location.</p></div><div className="map-frame"><iframe title="Map of Phoenix, Arizona" loading="lazy" src="https://www.google.com/maps?q=Phoenix%2C%20Arizona&output=embed" /></div></div></section></>;
}

function FAQSection() {
  return <section className="faq-section container section-pad"><div className="faq-heading"><span className="eyebrow">Good to know</span><h2>Questions,<br /><span>cleared up.</span></h2><p>Still deciding what your project needs? Here are a few helpful starting points.</p></div><FAQList /></section>;
}

function FAQList() {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${open === index ? 'open' : ''}`} key={faq.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{faq.question}</span><ChevronDown size={19} /></button><div className="faq-answer"><p>{faq.answer}</p></div></div>)}</div>;
}

function PrivacyPage() {
  return <><PageHero eyebrow="Your information" title={<>Privacy,<br /><em>kept simple.</em></>} copy="A plain-language overview of how this website handles information you choose to share." image={photos.boxes} /><section className="container legal-page section-pad"><span className="eyebrow">Privacy policy</span><h2>Information you choose to share</h2><p>When you use the contact form, you may choose to share details such as your name, phone number, email address, service preference, property location, project description, and an optional photo. This information is used to understand your request and respond to you.</p><h3>How we use requests</h3><p>Information submitted through this website is intended to help RDZ 5STAR Junk Removal LLC discuss your project and requested services. Please do not submit sensitive personal information through the form.</p><h3>Questions</h3><p>If you have a privacy question, call <a href={phoneHref}>{phone}</a> or use the contact page to get in touch.</p></section></>;
}

export default App;
