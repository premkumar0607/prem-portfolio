import React, { useState, useEffect, useRef } from 'react';
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  BookOpen,
  MapPin,
  Calendar,
  Building,
  Menu,
  X,
  ChevronUp,
  ExternalLink,
  Award,
  Trophy,
  FileText,
  GraduationCap,
  Code2,
  CheckCircle2,
  ArrowUpRight,
  Wrench,
  BarChart3,
  Layers,
  AppWindow,
  Workflow,
  FileCode2,
} from 'lucide-react';

/* ---------- Interactive 3D Neural Network & Starfield Canvas ---------- */
function HeroNeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, active: false };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const nodeCount = Math.min(75, Math.floor((width * height) / 16000));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 2 + 1.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * n.z;
        n.y += n.vy * n.z;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170) {
            n.x -= (dx / dist) * 0.45;
            n.y -= (dy / dist) * 0.45;
          }
        }

        // Draw node glow
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * n.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(165, 180, 252, ${0.35 + n.z * 0.25})`;
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 145) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect node to mouse cursor
        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(192, 132, 252, ${(1 - dist / 170) * 0.45})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-80" />;
}

/* ---------- 3D Interactive Tilt Card with Dynamic Spotlight ---------- */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

function TiltCard({ children, className = '', intensity = 8 }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      transition: 'transform 0.1s ease-out',
    });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...style, transformStyle: 'preserve-3d' }}
      className={`relative will-change-transform ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 60%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ---------- Scroll-Reveal Wrapper ---------- */
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'achievements', 'education'];

    const handleScroll = () => {
      const position = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPosition(position);
      setScrollProgress(totalHeight > 0 ? (position / totalHeight) * 100 : 0);
      setShowScrollTop(position > 650);

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: [string, string][] = [
    ['Home', 'hero'],
    ['About', 'about'],
    ['Skills', 'skills'],
    ['Experience', 'experience'],
    ['Projects', 'projects'],
    ['Achievements', 'achievements'],
    ['Education', 'education'],
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-gray-800 selection:bg-indigo-600 selection:text-white">
      <style>
        {`
        @keyframes animate-blob {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          33% { transform: translate(35px, -45px) scale(1.12) rotate(8deg); }
          66% { transform: translate(-25px, 25px) scale(0.92) rotate(-6deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }

        .animate-blob {
          animation: animate-blob 14s infinite alternate ease-in-out;
        }

        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }

        @keyframes float3D {
          0%, 100% { transform: translateY(0px) rotateZ(0deg); }
          50% { transform: translateY(-12px) rotateZ(1deg); }
        }

        .animate-float-3d {
          animation: float3D 6s ease-in-out infinite;
        }

        @keyframes orbitSlow {
          0% { transform: rotateX(68deg) rotateY(-12deg) rotateZ(0deg); }
          100% { transform: rotateX(68deg) rotateY(-12deg) rotateZ(360deg); }
        }

        @keyframes orbitReverse {
          0% { transform: rotateX(70deg) rotateY(22deg) rotateZ(360deg); }
          100% { transform: rotateX(70deg) rotateY(22deg) rotateZ(0deg); }
        }

        .animate-orbit-slow {
          animation: orbitSlow 16s linear infinite;
        }

        .animate-orbit-reverse {
          animation: orbitReverse 22s linear infinite;
        }

        @keyframes gridMove {
          0% { background-position: 0px 0px; }
          100% { background-position: 0px 60px; }
        }

        .hero-3d-grid {
          background-image:
            linear-gradient(to right, rgba(129, 140, 248, 0.22) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(129, 140, 248, 0.22) 1px, transparent 1px);
          background-size: 60px 60px;
          transform: perspective(550px) rotateX(65deg);
          transform-origin: center top;
          animation: gridMove 3.2s linear infinite;
        }

        .bg-dot-pattern {
          background-image: radial-gradient(rgba(99, 102, 241, 0.14) 1px, transparent 1px);
          background-size: 26px 26px;
        }

        .bg-grid-soft {
          background-image:
            linear-gradient(to right, rgba(99, 102, 241, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.05) 1px, transparent 1px);
          background-size: 44px 44px;
        }

        @keyframes scrollDown {
          0%, 100% { transform: translateY(0); opacity: 0.7; }
          50% { transform: translateY(6px); opacity: 1; }
        }

        .animate-scrollDown {
          animation: scrollDown 1.5s ease-in-out infinite;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(22px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes slideDown {
          0% { transform: translateY(-10px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }

        .animate-slideDown {
          animation: slideDown 0.25s ease-out forwards;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-gradient-text {
          background-size: 200% auto;
          animation: gradientShift 5s ease infinite;
        }
        `}
      </style>

      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_12px_rgba(129,140,248,0.8)] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3.5 rounded-full shadow-[0_10px_25px_rgba(99,102,241,0.45)] hover:shadow-[0_14px_30px_rgba(147,51,234,0.6)] hover:-translate-y-1 hover:scale-110 z-50 transition-all duration-300"
          aria-label="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

      {/* Header / Navigation */}
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrollPosition > 40
            ? 'bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.08)] border-b border-indigo-100/80'
            : 'bg-white/90 backdrop-blur-md shadow-sm'
        }`}
      >
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-20">
            <button onClick={scrollToTop} className="flex items-center gap-2.5 group text-left">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-md group-hover:rotate-6 group-hover:scale-105 transition-all duration-300">
                PK
              </div>
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-2xl tracking-tight">
                Portfolio
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map(([label, id]) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`font-medium relative group transition-colors px-2 py-1 text-sm ${
                      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700 hover:text-indigo-600'
                    }`}
                  >
                    {label}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    ></span>
                  </button>
                );
              })}
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdrZzpXGVtrlMVi3VqPb02Bx047_ecw60BlSqjQbq5QD0w2Gg/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-md hover:shadow-[0_10px_24px_rgba(99,102,241,0.4)] hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
              >
                <span>Contact Me</span>
                <ExternalLink size={15} />
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2.5 bg-indigo-50 rounded-full text-indigo-600 hover:bg-indigo-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-indigo-100 bg-white/95 backdrop-blur-md animate-slideDown">
              <div className="flex flex-col gap-2">
                {navItems.map(([label, id]) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`py-2.5 px-4 transition-colors rounded-xl flex items-center justify-between ${
                      activeSection === id
                        ? 'bg-indigo-50 text-indigo-600 font-semibold'
                        : 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50/60'
                    }`}
                  >
                    <span>{label}</span>
                    <ChevronUp size={16} className="transform rotate-90" />
                  </button>
                ))}
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdrZzpXGVtrlMVi3VqPb02Bx047_ecw60BlSqjQbq5QD0w2Gg/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white my-2 py-3 rounded-xl hover:shadow-lg transition-all duration-300 text-center mx-2 flex items-center justify-center gap-1.5 font-medium"
                >
                  <span>Contact Me</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section with Interactive 3D Neural Network & Perspective Grid */}
      <section id="hero" className="text-white pt-24 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950 via-slate-950 to-black">
          {/* Interactive Neural Network Canvas */}
          <HeroNeuralCanvas />

          {/* 3D Animated Perspective Floor Grid */}
          <div className="absolute inset-x-0 bottom-0 h-[48vh] overflow-hidden pointer-events-none opacity-65">
            <div className="hero-3d-grid w-[160%] -ml-[30%] h-[200%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950" />
          </div>

          {/* Deep Aurora Glows */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-indigo-600/25 rounded-full blur-3xl animate-blob"></div>
            <div className="absolute top-1/2 -right-32 w-[28rem] h-[28rem] bg-purple-600/25 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] bg-cyan-500/15 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 z-10 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 tracking-tight animate-fadeIn drop-shadow-[0_6px_24px_rgba(99,102,241,0.35)]">
                Prem Kumar R
              </h1>

              <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-purple-200 to-cyan-200 animate-gradient-text">
                AI & ML Enthusiast | Data Analyst
              </h2>

              <TiltCard intensity={4} className="rounded-2xl mb-8 md:max-w-3xl">
                <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl text-base md:text-lg leading-relaxed shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-white/15 text-indigo-50">
                  Passionate about transforming raw data into powerful insights. Skilled in Python programming with a strong foundation in data analytics, machine learning, deep learning, and data science. Proficient in building and deploying AI models using Python libraries such as NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn, as well as enterprise data validation and workflow automation.
                </div>
              </TiltCard>

              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a
                  href="https://linkedin.com/in/prem-kumar-2003in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-indigo-700 px-7 py-3.5 rounded-full font-semibold hover:bg-indigo-50 flex items-center gap-2 shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:shadow-[0_15px_35px_rgba(129,140,248,0.45)] hover:-translate-y-0.5 hover:scale-105 transition-all duration-300"
                >
                  <Linkedin size={20} />
                  Connect With Me
                </a>

                <a
                  href="https://github.com/premkumar0607"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-6 py-3.5 rounded-full font-semibold flex items-center gap-2 shadow-lg hover:-translate-y-0.5 hover:scale-105 transition-all duration-300"
                >
                  <Github size={20} />
                  GitHub
                </a>
              </div>
            </div>

            {/* 3D Floating Profile Photo with Orbital Rings */}
            <div className="relative flex-shrink-0 animate-float-3d" style={{ perspective: '1000px' }}>
              {/* Glowing 3D Rings */}
              <div className="pointer-events-none absolute -inset-8 rounded-full border border-indigo-400/40 animate-orbit-slow" />
              <div className="pointer-events-none absolute -inset-12 rounded-full border border-purple-400/30 animate-orbit-reverse" />
              <div className="absolute inset-0 -m-5 bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 rounded-full blur-2xl opacity-45 animate-pulse"></div>

              <TiltCard intensity={12} className="rounded-full">
                <div className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white/90 shadow-[0_25px_60px_rgba(0,0,0,0.6)] relative z-10 bg-indigo-900">
                  <img
                    src="/prem-portfolio/images/profile.png"
                    alt="Prem Kumar R"
                    className="w-full h-full object-cover"
                  />
                </div>
              </TiltCard>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-10 md:mt-0 md:absolute md:bottom-8 md:left-1/2 md:transform md:-translate-x-1/2 flex flex-col items-center text-white/70">
            <span className="text-xs uppercase tracking-widest mb-2">Scroll Down</span>
            <div className="w-6 h-11 border-2 border-white/40 rounded-full flex justify-center backdrop-blur-sm">
              <div className="w-1.5 h-2.5 bg-white rounded-full mt-2 animate-scrollDown"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white bg-dot-pattern relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-200/35 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-200/35 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-14 flex flex-col items-center">
              <span className="bg-indigo-100 text-indigo-800 px-4 py-1 rounded-full text-sm font-medium mb-4 shadow-sm">
                About Me
              </span>
              <h2 className="text-4xl font-bold text-gray-800 relative inline-block">
                Get to Know Me
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></span>
              </h2>
            </div>
          </Reveal>

          {/* Quick Stats Highlights with 3D Tilt */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 max-w-5xl mx-auto">
            {[
              { label: 'B.Tech AI & DS CGPA', value: '8.72', sub: 'First Class with Distinction' },
              { label: 'Department Standing', value: '2nd Rank', sub: 'S.A. Engineering College' },
              { label: 'Research Publication', value: 'IEEE Xplore', sub: 'Content-Based ML Engine' },
              { label: 'University Sports', value: '2x Bronze', sub: 'Anna University Zonal Chess' },
            ].map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 90}>
                <TiltCard intensity={9} className="rounded-2xl h-full">
                  <div className="bg-white/90 backdrop-blur-md border border-indigo-100 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all duration-300 text-center h-full">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-1">{stat.label}</p>
                    <p className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="bg-gradient-to-br from-indigo-50/90 via-white/90 to-purple-50/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-xl border border-indigo-100/90 mb-16 max-w-5xl mx-auto relative overflow-hidden">
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Passionate about Data Science, I am committed to transforming complex data into meaningful insights through analytical thinking and technical expertise. With a strong foundation in Python programming, data analytics, and AI model development, I continuously enhance my skills by working on real-world projects and exploring data-driven problem-solving techniques. My proficiency extends to key Python libraries such as NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn, enabling me to build and evaluate machine learning models effectively.
                </p>
                <p>
                  Currently, I work as a Quality Analyst at Chargeback Gurus while advancing my knowledge in Data Science, Machine Learning, and Large Language Model (LLM) applications. I enjoy automating data workflows, experimenting with AI-based solutions, and contributing to impactful, innovation-driven environments.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Core Competencies */}
          <Reveal delay={150}>
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-800">Core Competencies</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 max-w-5xl mx-auto">
              {['Data Science', 'Machine Learning', 'Python', 'Data Analysis', 'Artificial Intelligence'].map((skill, index) => (
                <TiltCard key={skill} intensity={10} className="rounded-xl">
                  <div
                    className={`bg-gradient-to-br p-5 rounded-xl shadow-md text-center border hover:shadow-xl transition-all duration-300 flex items-center justify-center h-full ${
                      index % 2 === 0
                        ? 'from-indigo-50 to-indigo-100 border-indigo-200'
                        : 'from-purple-50 to-purple-100 border-purple-200'
                    }`}
                  >
                    <p className={`font-semibold text-base md:text-lg ${index % 2 === 0 ? 'text-indigo-700' : 'text-purple-700'}`}>
                      {skill}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-gradient-to-b from-slate-50 via-indigo-50/35 to-white bg-grid-soft relative overflow-hidden">
        <div className="absolute top-24 left-10 w-72 h-72 bg-indigo-300/20 rounded-full blur-3xl animate-blob pointer-events-none"></div>
        <div className="absolute bottom-16 right-10 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
              <span className="bg-indigo-100 text-indigo-800 px-4 py-1 rounded-full text-sm font-medium mb-4 shadow-sm">
                What I Know
              </span>
              <h2 className="text-4xl font-bold text-gray-800 relative inline-block">
                Technical Skills
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Languages */}
            <Reveal delay={0}>
              <TiltCard intensity={7} className="rounded-2xl h-full">
                <div className="bg-white/90 backdrop-blur-md p-7 rounded-2xl shadow-xl border border-indigo-100 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="inline-flex items-center justify-center p-3.5 bg-indigo-100 rounded-2xl mb-5 text-indigo-600 shadow-inner">
                    <Code2 size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-5 text-indigo-600">Languages</h3>
                  <ul className="space-y-3">
                    {[
                      {
                        name: 'Python',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
                      },
                      {
                        name: 'SQL',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg',
                      },
                      {
                        name: 'Java',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
                      },
                    ].map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 hover:bg-indigo-50/80 border border-slate-100 hover:border-indigo-200 hover:translate-x-1 transition-all duration-200"
                      >
                        <img src={skill.icon} alt={skill.name} className="w-6 h-6 object-contain flex-shrink-0" />
                        <span className="font-medium text-gray-700">{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>

            {/* Libraries / Frameworks */}
            <Reveal delay={90}>
              <TiltCard intensity={7} className="rounded-2xl h-full">
                <div className="bg-white/90 backdrop-blur-md p-7 rounded-2xl shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="inline-flex items-center justify-center p-3.5 bg-purple-100 rounded-2xl mb-5 text-purple-600 shadow-inner">
                    <Layers size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-5 text-purple-600">Libraries & Frameworks</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      {
                        name: 'NumPy',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg',
                      },
                      {
                        name: 'Pandas',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg',
                      },
                      {
                        name: 'Matplotlib',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg',
                      },
                      {
                        name: 'Seaborn',
                        icon: 'https://seaborn.pydata.org/_images/logo-mark-lightbg.svg',
                      },
                      {
                        name: 'Scikit-learn',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg',
                      },
                      {
                        name: 'Streamlit',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg',
                      },
                      {
                        name: 'Flask',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg',
                      },
                      {
                        name: 'OpenCV',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg',
                      },
                      {
                        name: 'MediaPipe',
                        icon: 'https://cdn.simpleicons.org/mediapipe/0097A7',
                      },
                    ].map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 bg-purple-50/80 hover:bg-purple-100 text-purple-900 border border-purple-100 hover:border-purple-300 hover:scale-105 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200"
                      >
                        <img src={skill.icon} alt={skill.name} className="w-4 h-4 object-contain flex-shrink-0" />
                        <span>{skill.name}</span>
                      </span>
                    ))}

                    <span className="inline-flex items-center gap-2 bg-purple-50/80 hover:bg-purple-100 text-purple-900 border border-purple-100 hover:border-purple-300 hover:scale-105 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200">
                      <AppWindow size={16} className="text-purple-600 flex-shrink-0" />
                      <span>tkinter</span>
                    </span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Developer Tools */}
            <Reveal delay={180}>
              <TiltCard intensity={7} className="rounded-2xl h-full">
                <div className="bg-white/90 backdrop-blur-md p-7 rounded-2xl shadow-xl border border-indigo-100 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="inline-flex items-center justify-center p-3.5 bg-indigo-100 rounded-2xl mb-5 text-indigo-600 shadow-inner">
                    <Wrench size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-5 text-indigo-600">Developer Tools</h3>
                  <ul className="space-y-3">
                    {[
                      {
                        name: 'Google Colab',
                        icon: 'https://cdn.simpleicons.org/googlecolab/F9AB00',
                      },
                      {
                        name: 'Jupyter Notebook',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg',
                      },
                      {
                        name: 'VS Code',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
                      },
                      {
                        name: 'Git',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
                      },
                      {
                        name: 'Linux',
                        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
                      },
                    ].map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 hover:bg-indigo-50/80 border border-slate-100 hover:border-indigo-200 hover:translate-x-1 transition-all duration-200"
                      >
                        <img src={skill.icon} alt={skill.name} className="w-6 h-6 object-contain flex-shrink-0" />
                        <span className="font-medium text-gray-700">{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>

            {/* Data Analytics */}
            <Reveal delay={270}>
              <TiltCard intensity={7} className="rounded-2xl h-full">
                <div className="bg-white/90 backdrop-blur-md p-7 rounded-2xl shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="inline-flex items-center justify-center p-3.5 bg-purple-100 rounded-2xl mb-5 text-purple-600 shadow-inner">
                    <BarChart3 size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-5 text-purple-600">Data Analytics</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 hover:bg-purple-50/80 border border-slate-100 hover:border-purple-200 hover:translate-x-1 transition-all duration-200">
                      <img
                        src="https://img.icons8.com/color/48/microsoft-excel-2019--v1.png"
                        alt="Microsoft Excel"
                        className="w-6 h-6 object-contain flex-shrink-0"
                      />
                      <span className="font-medium text-gray-700">Microsoft Excel</span>
                    </li>

                    <li className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 hover:bg-purple-50/80 border border-slate-100 hover:border-purple-200 hover:translate-x-1 transition-all duration-200">
                      <Workflow size={22} className="text-emerald-600 flex-shrink-0" />
                      <span className="font-medium text-gray-700">Power Query</span>
                    </li>

                    <li className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 hover:bg-purple-50/80 border border-slate-100 hover:border-purple-200 hover:translate-x-1 transition-all duration-200">
                      <FileCode2 size={22} className="text-indigo-600 flex-shrink-0" />
                      <span className="font-medium text-gray-700">VBA Macros</span>
                    </li>

                    <li className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 hover:bg-purple-50/80 border border-slate-100 hover:border-purple-200 hover:translate-x-1 transition-all duration-200">
                      <img
                        src="https://img.icons8.com/color/48/power-bi.png"
                        alt="Power BI"
                        className="w-6 h-6 object-contain flex-shrink-0"
                      />
                      <span className="font-medium text-gray-700">Power BI</span>
                    </li>
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-white bg-dot-pattern relative overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
              <span className="bg-indigo-100 text-indigo-800 px-4 py-1 rounded-full text-sm font-medium mb-4 shadow-sm">
                My Journey
              </span>
              <h2 className="text-4xl font-bold text-gray-800 relative inline-block">
                Professional Experience
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></span>
              </h2>
            </div>
          </Reveal>

          <div className="space-y-10 max-w-6xl mx-auto">
            {/* Chargeback Gurus */}
            <Reveal>
              <TiltCard intensity={3} className="rounded-2xl">
                <div className="bg-gradient-to-r from-indigo-50/90 via-white to-purple-50/90 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-indigo-100 hover:shadow-2xl transition-all duration-300">
                  <div className="md:flex gap-8">
                    <div className="md:w-1/3 mb-6 md:mb-0">
                      <div className="bg-white px-3 py-1.5 inline-block rounded-lg shadow-sm mb-3 border border-indigo-100">
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-bold text-base">
                          Sep 2025 - Present
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2 text-gray-800">Quality Analyst (QA)</h3>
                      <div className="flex flex-col gap-2 text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <Building size={18} className="text-indigo-600" />
                          <span className="text-indigo-700 font-semibold">Chargeback Gurus</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={18} className="text-indigo-600" />
                          <span>Guindy, Chennai</span>
                        </div>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-amber-200">
                        <Trophy size={18} className="text-amber-500" />
                        <span className="text-indigo-800 font-semibold text-sm">Extra Miler Award Nominee</span>
                      </div>
                    </div>

                    <div className="md:w-2/3">
                      <h4 className="font-bold text-lg mb-4 text-indigo-700">
                        Chargeback Operations, Data Quality & Automation
                      </h4>
                      <ul className="space-y-3.5 text-gray-700">
                        {[
                          'Reconciled chargeback transactions by validating case details, transaction amounts, currencies, and statuses to identify discrepancies and maintain data accuracy.',
                          'Reviewed dispute reason codes, case documentation, and chargeback details in alignment with card network guidelines and dispute processing requirements.',
                          'Automated reconciliation and data validation tasks using Excel Power Query and VBA macros.',
                          'Cleaned and transformed JSON production data for quality checks and data analysis.',
                          'Nominated for the Extra Miler Award for dedication and contributions to the team.',
                        ].map((point, idx) => (
                          <li key={idx} className="flex gap-3 items-start">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold mt-0.5 shadow-sm">
                              {idx + 1}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Surya Induction Engineering */}
            <Reveal delay={80}>
              <TiltCard intensity={3} className="rounded-2xl">
                <div className="bg-gradient-to-r from-purple-50/90 via-white to-indigo-50/90 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
                  <div className="md:flex gap-8">
                    <div className="md:w-1/3 mb-6 md:mb-0">
                      <div className="bg-white px-3 py-1.5 inline-block rounded-lg shadow-sm mb-3 border border-purple-100">
                        <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent font-bold text-base">
                          Mar 2025 - June 2025
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2 text-gray-800">Software Developer Internship</h3>
                      <div className="flex flex-col gap-2 text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <Building size={18} className="text-purple-600" />
                          <a
                            href="https://www.suryainduction.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 font-semibold"
                          >
                            Surya Induction Engineering
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={18} className="text-purple-600" />
                          <span>Melpakkam, Avadi, Chennai</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:w-2/3">
                      <h4 className="font-bold text-lg mb-4 text-purple-700">Energy Consumption Dashboard Project</h4>
                      <ul className="space-y-3.5 text-gray-700">
                        {[
                          'Developed real-time dashboards to monitor energy consumption using interactive charts and graphs.',
                          'Integrated API data from multiple devices to fetch and display live energy usage.',
                          'Added filters for custom date ranges and device selection to improve data analysis flexibility.',
                          'Improved user interface with responsive design, modals, and loading animations for better user experience.',
                        ].map((point, idx) => (
                          <li key={idx} className="flex gap-3 items-start">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold mt-0.5 shadow-sm">
                              {idx + 1}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Men Power Media Network */}
            <Reveal delay={120}>
              <TiltCard intensity={3} className="rounded-2xl">
                <div className="bg-gradient-to-r from-indigo-50/90 via-white to-purple-50/90 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-indigo-100 hover:shadow-2xl transition-all duration-300">
                  <div className="md:flex gap-8">
                    <div className="md:w-1/3 mb-6 md:mb-0">
                      <div className="bg-white px-3 py-1.5 inline-block rounded-lg shadow-sm mb-3 border border-indigo-100">
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-bold text-base">
                          Jan 2025 - Feb 2025
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2 text-gray-800">Data Analyst Internship</h3>
                      <div className="flex flex-col gap-2 text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <Building size={18} className="text-indigo-600" />
                          <a
                            href="https://menpower.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 font-semibold"
                          >
                            Men Power Media Network (MP TV)
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={18} className="text-indigo-600" />
                          <span>Nemili, Ranipet District</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:w-2/3">
                      <ul className="space-y-3.5 text-gray-700">
                        {[
                          'Proficient in data analysis using Google Sheets and Python libraries.',
                          'Skilled in data visualization using Tableau and Python libraries.',
                          'Created a Google Maps scraper using Beautiful Soup and tkinter.',
                        ].map((point, idx) => (
                          <li key={idx} className="flex gap-3 items-start">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold mt-0.5 shadow-sm">
                              {idx + 1}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* MSME */}
            <Reveal delay={160}>
              <TiltCard intensity={3} className="rounded-2xl">
                <div className="bg-gradient-to-r from-purple-50/90 via-white to-indigo-50/90 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300">
                  <div className="md:flex gap-8">
                    <div className="md:w-1/3 mb-6 md:mb-0">
                      <div className="bg-white px-3 py-1.5 inline-block rounded-lg shadow-sm mb-3 border border-purple-100">
                        <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent font-bold text-base">
                          Jan 2024 - Feb 2024
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2 text-gray-800">AI and ML Internship</h3>
                      <div className="flex flex-col gap-2 text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <Building size={18} className="text-purple-600" />
                          <a
                            href="https://msme.gov.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 font-semibold"
                          >
                            Ministry of Micro, Small & Medium Enterprises (MSME)
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={18} className="text-purple-600" />
                          <span>Guindy, Chennai</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:w-2/3">
                      <ul className="space-y-3.5 text-gray-700">
                        {[
                          'Conducted data collection and exploratory data analysis (EDA) using Python libraries.',
                          'Developed and validated machine learning models using Scikit-learn.',
                          'Created visual reports with Matplotlib and Seaborn.',
                        ].map((point, idx) => (
                          <li key={idx} className="flex gap-3 items-start">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold mt-0.5 shadow-sm">
                              {idx + 1}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Projects & IEEE Research Section */}
      <section id="projects" className="py-24 bg-gradient-to-b from-slate-50 to-white bg-grid-soft relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-14 flex flex-col items-center">
              <span className="bg-indigo-100 text-indigo-800 px-4 py-1 rounded-full text-sm font-medium mb-4 shadow-sm">
                Research & Engineering
              </span>
              <h2 className="text-4xl font-bold mb-4 text-gray-800 relative inline-block">
                Featured Projects & Publication
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mt-3">
                Showcasing peer-reviewed IEEE research and applied machine learning projects in recommendation engines and computer vision.
              </p>
            </div>
          </Reveal>

          <div className="space-y-14 max-w-6xl mx-auto">
            {/* Project 1: Movie Recommendation System + IEEE Paper */}
            <Reveal>
              <TiltCard intensity={3} className="rounded-2xl">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-indigo-200 hover:shadow-2xl transition-all duration-500 group">
                  <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 px-6 py-2.5 text-white flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <FileText size={16} />
                      <span>Published on IEEE Xplore • Document ID: 11026156</span>
                    </div>
                    <a
                      href="https://ieeexplore.ieee.org/document/11026156"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full font-medium flex items-center gap-1 transition-colors"
                    >
                      <span>Read IEEE Paper</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="md:flex">
                    <div className="md:w-2/5 relative overflow-hidden bg-slate-100">
                      <img
                        src="/prem-portfolio/images/01.png"
                        alt="Movie Recommendation System"
                        className="w-full h-full min-h-[340px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6 md:p-8 md:w-3/5 flex flex-col">
                      <h3 className="text-2xl font-bold mb-1 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                        Adaptive Movie Recommendation System (IEEE Published)
                      </h3>
                      <p className="text-sm font-medium text-indigo-700 mb-4 italic">
                        Paper Title: “Streamlit Enabled Adaptive Movie Recommendation Systems using Content-Based Filtering Techniques”
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy', 'Cosine Similarity', 'IEEE Xplore'].map((tech) => (
                          <span
                            key={tech}
                            className="bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-800 border border-indigo-200 px-3 py-1 rounded-full text-xs font-semibold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl mb-6 flex-grow border border-indigo-100/60">
                        <p className="text-gray-700 mb-3 text-sm md:text-base leading-relaxed">
                          Published in IEEE Xplore, this research and implementation addresses decision fatigue on streaming platforms by leveraging content-based filtering over TMDB metadata to deliver personalized film recommendations without relying solely on popularity bias.
                        </p>
                        <div className="space-y-2">
                          {[
                            'Preprocessed large-scale TMDB movie metadata (genres, keywords, cast, overview) using Pandas and NumPy.',
                            'Engineered textual feature vectors using Scikit-learn CountVectorizer (Bag of Words) and computed pairwise Cosine Similarity matrices.',
                            'Built an interactive Streamlit web application allowing users to query any title and receive instant similarity-ranked movie recommendations.',
                          ].map((item, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <CheckCircle2 size={17} className="text-indigo-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href="https://ieeexplore.ieee.org/document/11026156"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                        >
                          <FileText size={18} />
                          View IEEE Paper
                        </a>
                        <a
                          href="https://github.com/premkumar0607/MOVIE-RECOMMENDATION-ENGINE"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                        >
                          <Github size={18} />
                          View Source Code
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Project 2: Crime Perpetrator Detection System */}
            <Reveal delay={80}>
              <TiltCard intensity={3} className="rounded-2xl">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-purple-100 hover:shadow-2xl transition-all duration-500 group">
                  <div className="md:flex">
                    <div className="md:w-2/5 relative overflow-hidden bg-slate-100">
                      <img
                        src="/prem-portfolio/images/02.png"
                        alt="Crime Perpetrator Detection System"
                        className="w-full h-full min-h-[340px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6 md:p-8 md:w-3/5 flex flex-col">
                      <h3 className="text-2xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
                        Crime Perpetrator Detection System
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {['Python', 'OpenCV', 'DeepFace', 'RetinaFace', 'Streamlit', 'NumPy'].map((tech) => (
                          <span
                            key={tech}
                            className="bg-gradient-to-r from-purple-50 to-purple-100 text-purple-800 border border-purple-200 px-3 py-1 rounded-full text-xs font-semibold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-xl mb-6 flex-grow border border-purple-100/60">
                        <p className="text-gray-700 mb-3 text-sm md:text-base leading-relaxed">
                          An AI-powered surveillance analysis system that automates suspect identification from CCTV video streams and still images using deep facial recognition pipelines.
                        </p>
                        <div className="space-y-2">
                          {[
                            'Captures and parses CCTV video frames using OpenCV for automated face detection and extraction.',
                            'Extracts and indexes key facial frames for rapid forensic comparison.',
                            'Integrates DeepFace with RetinaFace backend to verify and match suspects against reference query images.',
                          ].map((item, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <CheckCircle2 size={17} className="text-purple-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <a
                        href="https://github.com/premkumar0607/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 self-start"
                      >
                        <Github size={18} />
                        View on GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Project 3: Real-time Hand Gesture Recognition */}
            <Reveal delay={120}>
              <TiltCard intensity={3} className="rounded-2xl">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-indigo-100 hover:shadow-2xl transition-all duration-500 group">
                  <div className="md:flex">
                    <div className="md:w-2/5 relative overflow-hidden bg-slate-100">
                      <img
                        src="/prem-portfolio/images/03.png"
                        alt="Real-time Hand Gesture Recognition"
                        className="w-full h-full min-h-[340px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6 md:p-8 md:w-3/5 flex flex-col">
                      <h3 className="text-2xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                        Real-time Hand Gesture Recognition
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {['Python', 'OpenCV', 'MediaPipe', 'NumPy'].map((tech) => (
                          <span
                            key={tech}
                            className="bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-800 border border-indigo-200 px-3 py-1 rounded-full text-xs font-semibold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl mb-6 flex-grow border border-indigo-100/60">
                        <p className="text-gray-700 mb-3 text-sm md:text-base leading-relaxed">
                          A touchless human-computer interaction system that maps live hand gestures captured via webcam directly into system keyboard controls.
                        </p>
                        <div className="space-y-2">
                          {[
                            'Captures low-latency real-time webcam video feeds using OpenCV.',
                            'Tracks 21 3D hand landmarks per frame with MediaPipe Hands.',
                            'Computes fingertip coordinate geometries using NumPy to trigger responsive keyboard events.',
                          ].map((item, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <CheckCircle2 size={17} className="text-indigo-600 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700 text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <a
                        href="https://github.com/premkumar0607/Real-time-Hand-Gesture-Recognition-System"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 self-start"
                      >
                        <Github size={18} />
                        View on GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* College Achievements & Honors Section */}
      <section id="achievements" className="py-24 bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/70 bg-dot-pattern relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
              <span className="bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-sm font-medium mb-4 shadow-sm">
                Honors & Extracurriculars
              </span>
              <h2 className="text-4xl font-bold mb-4 text-gray-800 relative inline-block">
                College Achievements & Awards
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mt-3">
                Academic excellence, peer-reviewed research publication, and university-level sports achievements during B.Tech at S.A. Engineering College.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Achievement 1: Department 2nd Rank */}
            <Reveal delay={0}>
              <TiltCard intensity={8} className="rounded-2xl h-full">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-amber-200/80 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center mb-6 shadow-md">
                    <GraduationCap size={28} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">
                    Academic Excellence • 2021–2025
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Department 2nd Rank Holder</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                    Graduated with <strong>First Class with Distinction (8.72 CGPA)</strong>, securing <strong>2nd Rank</strong> in the Department of B.Tech Artificial Intelligence and Data Science at S.A. Engineering College (Anna University).
                  </p>
                  <a
                    href="https://drive.google.com/file/d/10O9sWARI3oWLv1aU1qiDny558yJKsfnU/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors"
                  >
                    <Award size={17} />
                    <span>View 2nd Rank Proof</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </TiltCard>
            </Reveal>

            {/* Achievement 2: 2x Bronze Medals in Chess */}
            <Reveal delay={100}>
              <TiltCard intensity={8} className="rounded-2xl h-full">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-indigo-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center mb-6 shadow-md">
                    <Trophy size={28} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
                    Anna University Sports Board
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    2x Bronze Medalist — Zonal Chess Tournaments
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                    Represented S.A. Engineering College Men’s Chess Team and won <strong>two Bronze Medals (3rd Position)</strong> in consecutive Anna University Zonal Tournaments (2022–2023 & 2023–2024).
                  </p>
                  <div className="space-y-2.5">
                    <a
                      href="https://drive.google.com/file/d/1XojwWsFZWK2UfTTKywZWyCxKyE_XsO6a/view"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold py-2 px-4 rounded-xl text-xs transition-colors"
                    >
                      <span>Zonal Certificate (2023–2024)</span>
                      <ExternalLink size={14} />
                    </a>
                    <a
                      href="https://drive.google.com/file/d/11Oi9LTxH-aQXhWLdPYYT2nQe7o1S3U-M/view"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between w-full bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-semibold py-2 px-4 rounded-xl text-xs transition-colors"
                    >
                      <span>Zonal Certificate (2022–2023)</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Achievement 3: IEEE Research Paper */}
            <Reveal delay={200}>
              <TiltCard intensity={8} className="rounded-2xl h-full">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-purple-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 text-white flex items-center justify-center mb-6 shadow-md">
                    <FileText size={28} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-1">
                    Research & Publication
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">IEEE Xplore Published Researcher</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                    Authored and published <em>“Streamlit Enabled Adaptive Movie Recommendation Systems using Content-Based Filtering Techniques”</em> on IEEE Xplore, demonstrating real-time ML recommendation architectures.
                  </p>
                  <a
                    href="https://ieeexplore.ieee.org/document/11026156"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors"
                  >
                    <FileText size={17} />
                    <span>View on IEEE Xplore</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 bg-white bg-grid-soft relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
              <span className="bg-indigo-100 text-indigo-800 px-4 py-1 rounded-full text-sm font-medium mb-4 shadow-sm">
                Academic Background
              </span>
              <h2 className="text-4xl font-bold text-gray-800 relative inline-block">
                Education
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></span>
              </h2>
            </div>
          </Reveal>

          <div className="max-w-3xl mx-auto space-y-10">
            {/* S.A. Engineering College */}
            <Reveal>
              <TiltCard intensity={4} className="rounded-2xl">
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-xl border border-indigo-100 overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="h-24 bg-gradient-to-r from-indigo-600 to-purple-600 relative">
                    <div className="absolute -bottom-11 left-8 w-24 h-24 bg-white p-1.5 rounded-2xl shadow-lg flex items-center justify-center">
                      <div className="w-full h-full bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                        <span className="text-white text-xl font-bold">B.Tech</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 pt-16">
                    <h3 className="text-2xl font-bold mb-1 text-indigo-700">S.A. Engineering College</h3>
                    <p className="text-lg font-medium mb-4 text-gray-800">
                      Bachelor of Technology in Artificial Intelligence and Data Science
                    </p>
                    <div className="flex flex-wrap gap-3 text-gray-600 mb-5 text-sm">
                      <div className="flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full shadow-sm">
                        <Calendar size={15} className="text-indigo-600" />
                        <span>2021 - 2025</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full shadow-sm">
                        <MapPin size={15} className="text-indigo-600" />
                        <span>Chennai, Tamil Nadu</span>
                      </div>
                    </div>
                    <div className="bg-white/90 p-4 rounded-xl border border-indigo-100 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-gray-700 font-medium">
                        CGPA: <span className="text-indigo-600 font-bold text-lg">8.72</span>{' '}
                        <span className="text-xs bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full font-semibold ml-1">
                          First Class with Distinction • 2nd Rank
                        </span>
                      </p>
                      <a
                        href="https://drive.google.com/file/d/10O9sWARI3oWLv1aU1qiDny558yJKsfnU/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                      >
                        <span>Rank Certificate</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Bharathidhasanar Matriculation Higher Secondary School */}
            <Reveal delay={100}>
              <TiltCard intensity={4} className="rounded-2xl">
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl shadow-xl border border-purple-100 overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="h-24 bg-gradient-to-r from-purple-600 to-indigo-600 relative">
                    <div className="absolute -bottom-11 left-8 w-24 h-24 bg-white p-1.5 rounded-2xl shadow-lg flex items-center justify-center">
                      <div className="w-full h-full bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                        <span className="text-white text-xl font-bold">HSC</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 pt-16">
                    <h3 className="text-2xl font-bold mb-1 text-purple-700">
                      Bharathidhasanar Matriculation Higher Secondary School
                    </h3>
                    <p className="text-lg font-medium mb-4 text-gray-800">Higher Secondary Education (HSC & SSLC)</p>
                    <div className="flex flex-wrap gap-3 text-gray-600 mb-5 text-sm">
                      <div className="flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full shadow-sm">
                        <Calendar size={15} className="text-purple-600" />
                        <span>2018 - 2021</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full shadow-sm">
                        <MapPin size={15} className="text-purple-600" />
                        <span>Arakkonam, Tamil Nadu</span>
                      </div>
                    </div>
                    <div className="bg-white/90 p-4 rounded-xl border border-purple-100">
                      <div className="grid grid-cols-2 gap-4 divide-x divide-purple-100">
                        <div className="text-center">
                          <p className="text-gray-600 text-sm">Class XII</p>
                          <p className="text-purple-600 font-bold text-xl">90.17%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-600 text-sm">Class X</p>
                          <p className="text-purple-600 font-bold text-xl">89.8%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-950 via-indigo-950 to-purple-950 text-white py-16 mt-auto relative overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-5xl text-center">
          <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-indigo-300 to-purple-200 bg-clip-text text-transparent">
            Let's Connect
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 mx-auto rounded-full mb-6"></div>
          <p className="text-indigo-200 max-w-2xl mx-auto mb-8">
            I'm always open to discussing new projects, AI/ML research or opportunities to collaborate.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mb-10">
            <a
              href="mailto:prem672003@gmail.com"
              className="bg-white/10 backdrop-blur-sm p-4 rounded-full hover:bg-indigo-500/30 hover:-translate-y-1 transition-all duration-300 group border border-white/10"
              aria-label="Email"
            >
              <Mail size={22} className="text-white group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://github.com/premkumar0607"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm p-4 rounded-full hover:bg-indigo-500/30 hover:-translate-y-1 transition-all duration-300 group border border-white/10"
              aria-label="GitHub"
            >
              <Github size={22} className="text-white group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://linkedin.com/in/prem-kumar-2003in/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm p-4 rounded-full hover:bg-indigo-500/30 hover:-translate-y-1 transition-all duration-300 group border border-white/10"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} className="text-white group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://instagram.com/prem.kumar.67"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm p-4 rounded-full hover:bg-indigo-500/30 hover:-translate-y-1 transition-all duration-300 group border border-white/10"
              aria-label="Instagram"
            >
              <Instagram size={22} className="text-white group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://medium.com/@prem672003"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm p-4 rounded-full hover:bg-indigo-500/30 hover:-translate-y-1 transition-all duration-300 group border border-white/10"
              aria-label="Medium"
            >
              <BookOpen size={22} className="text-white group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <div className="border-t border-white/10 pt-8 text-indigo-200/80 text-sm">
            <p className="mb-1">© 2026 Prem Kumar R. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;