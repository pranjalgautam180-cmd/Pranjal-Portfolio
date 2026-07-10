import { useState, useEffect, useRef } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code2,
  Database,
  Wrench,
  Layers,
  ChevronDown,
  ArrowUpRight,
  Terminal,
  Globe,
  Menu,
  X,
} from 'lucide-react';

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact'];

const SKILLS = {
  Frontend: {
    icon: <Layers size={18} />,
    items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  Backend: {
    icon: <Terminal size={18} />,
    items: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'GraphQL'],
  },
  Database: {
    icon: <Database size={18} />,
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'],
  },
  'Tools & Others': {
    icon: <Wrench size={18} />,
    items: ['Git', 'Docker', 'AWS', 'Vercel', 'Postman', 'Figma'],
  },
};

const PROJECTS = [
  {
    name: 'Algo Atlas',
    description:
      'An interactive web application designed to simplify the learning of Data Structures and Algorithms through visual explanations and structured content. It provides an engaging learning experience that helps users understand algorithm concepts more effectively while improving their problem-solving skills.',
    stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    live: 'https://algo-atlas-phi.vercel.app/',
    github: 'https://github.com/pranjalgautam180-cmd/algo-atlas',
    color: 'from-sky-500 to-blue-600',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function FadeIn({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map(s => s.toLowerCase());
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-slate-100 font-sans selection:bg-sky-500/30">
      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0a0f1a]/95 backdrop-blur-md border-b border-slate-800/60 shadow-xl shadow-black/30' : ''
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sky-400 font-bold text-lg tracking-tight hover:text-sky-300 transition-colors"
          >
            PKG<span className="text-slate-400">.</span>dev
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeSection === link.toLowerCase()
                      ? 'text-sky-400 bg-sky-400/10'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`}
                >
                  {link}
                </button>
              </li>
            ))}
            <li>
              <a
                href="mailto:pranjalgautam180.com"
                className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-white transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/30"
              >
                Hire Me
              </a>
            </li>
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-72 border-b border-slate-800' : 'max-h-0'
          } bg-[#0a0f1a]/98 backdrop-blur-md`}
        >
          <ul className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(link => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-slate-100 hover:bg-slate-800/60 transition-colors"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
        {/* Background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-700/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-400 text-sm font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 leading-none animate-hero-title">
            <span className="block text-slate-100">Pranjal Kumar</span>
            <span className="block bg-gradient-to-r from-sky-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Gautam
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-medium mt-4 mb-4 animate-hero-sub">
            Full-Stack Web Developer
          </p>

          <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10 animate-hero-sub">
            "Building scalable web applications with clean code and seamless user experiences"
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-hero-cta">
            <button
              onClick={() => scrollTo('Projects')}
              className="group flex items-center gap-2 px-7 py-3.5 bg-sky-500 hover:bg-sky-400 rounded-xl font-semibold text-white transition-all duration-200 hover:shadow-xl hover:shadow-sky-500/30 hover:-translate-y-0.5"
            >
              View Projects
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('Contact')}
              className="flex items-center gap-2 px-7 py-3.5 border border-slate-700 hover:border-slate-500 rounded-xl font-semibold text-slate-300 hover:text-slate-100 transition-all duration-200 hover:bg-slate-800/50"
            >
              Get In Touch
            </button>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-4 animate-hero-cta">
            {[
              { icon: <Github size={20} />, href: 'https://github.com/pranjalgautam180-cmd', label: 'GitHub' },
              { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/feed/', label: 'LinkedIn' },
              { icon: <Mail size={20} />, href: 'mailto:pranjalgautam180.com', label: 'Email' },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 flex items-center justify-center rounded-xl border border-slate-700 text-slate-400 hover:text-sky-400 hover:border-sky-500/50 hover:bg-sky-500/10 transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <button
          onClick={() => scrollTo('About')}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-600 hover:text-slate-400 transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown size={28} />
        </button>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-14">
              <span className="w-8 h-px bg-sky-500" />
              <span className="text-sky-400 text-sm font-semibold uppercase tracking-widest">About Me</span>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn delay={100}>
              <div className="relative">
                <div className="w-full aspect-square max-w-sm mx-auto md:mx-0 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/60 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-blue-600/10" />
                  <div className="relative z-10 text-center px-8">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl shadow-sky-500/20 mx-auto mb-4">
                      PG
                    </div>
                    <p className="text-slate-300 font-semibold text-lg">Pranjal Kumar Gautam</p>
                    <p className="text-sky-400 text-sm mt-1">Full-Stack Developer</p>
                    <div className="mt-6 flex items-center justify-center gap-2 text-slate-500 text-sm">
                      <MapPin size={14} className="text-sky-500" />
                      Lucknow, Uttar Pradesh
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl border border-sky-500/20 -z-10" />
                <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-2xl border border-sky-500/10 -z-10" />
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6 leading-tight">
                  Passionate about building{' '}
                  <span className="text-sky-400">meaningful</span> digital experiences
                </h2>
                <p className="text-slate-400 leading-relaxed mb-8 text-base md:text-lg">
                  I'm a passionate Computer Science student with a strong interest in full-stack web development and problem-solving. I enjoy building responsive, user-friendly applications using technologies like React, Node.js, Express, and MongoDB while continuously expanding my skills.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { label: 'Focus', value: 'Full-Stack Dev' },
                    { label: 'Degree', value: 'Computer Science' },
                    { label: 'Location', value: 'Lucknow, UP' },
                    { label: 'Status', value: 'Open to Work' },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-slate-800/50 border border-slate-700/60 rounded-xl px-4 py-3">
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{label}</p>
                      <p className="text-slate-200 font-semibold text-sm">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://github.com/pranjalgautam180-cmd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    <Github size={16} />
                    github.com/pranjalgautam180-cmd
                  </a>
                  <span className="text-slate-700">|</span>
                  <a
                    href="https://www.linkedin.com/feed/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-6 bg-slate-900/40">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-sky-500" />
              <span className="text-sky-400 text-sm font-semibold uppercase tracking-widest">Skills</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-14">
              Technical <span className="text-sky-400">Expertise</span>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(SKILLS).map(([category, { icon, items }], i) => (
              <FadeIn key={category} delay={i * 100}>
                <div className="group h-full bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 hover:border-sky-500/40 hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/5">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center group-hover:bg-sky-500/25 transition-colors">
                      {icon}
                    </div>
                    <h3 className="font-semibold text-slate-200 text-sm">{category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map(skill => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-lg bg-slate-700/60 text-slate-300 border border-slate-600/40 hover:border-sky-500/40 hover:text-sky-300 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-sky-500" />
              <span className="text-sky-400 text-sm font-semibold uppercase tracking-widest">Projects</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-14">
              Featured <span className="text-sky-400">Work</span>
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, i) => (
              <FadeIn key={project.name} delay={i * 150}>
                <div className="group relative h-full bg-slate-800/40 border border-slate-700/60 rounded-2xl overflow-hidden hover:border-sky-500/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-sky-500/10 flex flex-col">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${project.color}`} />
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500/20 to-blue-600/20 border border-sky-500/20 flex items-center justify-center">
                        <Code2 size={22} className="text-sky-400" />
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code"
                          className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-slate-100 hover:border-slate-500 transition-colors"
                        >
                          <Github size={16} />
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View live project"
                          className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-sky-400 hover:border-sky-500/50 transition-colors"
                        >
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-sky-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.stack.map(tech => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors group/link"
                    >
                      <Globe size={15} />
                      View Live Project
                      <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}

            {/* More coming soon card */}
            <FadeIn delay={150}>
              <div className="h-full min-h-[280px] bg-slate-800/20 border border-dashed border-slate-700/60 rounded-2xl flex flex-col items-center justify-center p-8 text-center hover:border-slate-600 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-4">
                  <Code2 size={22} className="text-slate-500" />
                </div>
                <p className="text-slate-400 font-semibold mb-2">More Projects Coming Soon</p>
                <p className="text-slate-600 text-sm">Currently working on exciting new projects</p>
                <a
                  href="https://github.com/pranjalgautam180-cmd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center gap-2 text-xs text-slate-500 hover:text-sky-400 transition-colors"
                >
                  <Github size={14} />
                  Follow on GitHub
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-slate-900/40">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-sky-500" />
              <span className="text-sky-400 text-sm font-semibold uppercase tracking-widest">Contact</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
              Let's <span className="text-sky-400">Work Together</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg max-w-xl mb-14">
              I'm currently open to new opportunities and collaborations. Whether you have a project in mind or just want to say hello, my inbox is always open.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn delay={100}>
              <div className="space-y-4">
                {[
                  { icon: <Mail size={20} />, label: 'Email', value: 'pranjalgautam180.com', href: 'mailto:pranjalgautam180.com' },
                  { icon: <Phone size={20} />, label: 'Phone', value: '+91 6307732661', href: 'tel:+916307732661' },
                  { icon: <MapPin size={20} />, label: 'Location', value: 'Lucknow, Uttar Pradesh', href: undefined },
                  { icon: <Github size={20} />, label: 'GitHub', value: 'pranjalgautam180-cmd', href: 'https://github.com/pranjalgautam180-cmd' },
                  { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'View Profile', href: 'https://www.linkedin.com/feed/' },
                ].map(({ icon, label, value, href }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 bg-slate-800/40 border border-slate-700/60 rounded-xl px-5 py-4 hover:border-sky-500/40 hover:bg-slate-800/60 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center shrink-0 group-hover:bg-sky-500/25 transition-colors">
                      {icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-slate-300 text-sm font-medium hover:text-sky-400 transition-colors truncate block"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-slate-300 text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="h-full bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/60 rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-6">
                    <Mail size={26} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3">Ready to collaborate?</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    I'm excited about new projects and opportunities. Let's build something amazing together — whether it's a full-stack application, an API, or an interactive UI.
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href="mailto:pranjalgautam180.com"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-sky-500 hover:bg-sky-400 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/30"
                  >
                    <Mail size={16} />
                    Send an Email
                  </a>
                  <a
                    href="https://www.linkedin.com/feed/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-600 hover:border-slate-400 rounded-xl font-semibold text-slate-300 hover:text-slate-100 text-sm transition-all duration-200 hover:bg-slate-800/50"
                  >
                    <Linkedin size={16} />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <p>
            Designed & Built by{' '}
            <span className="text-slate-400 font-medium">Pranjal Kumar Gautam</span>
          </p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/pranjalgautam180-cmd" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="mailto:pranjalgautam180.com" className="hover:text-slate-400 transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
