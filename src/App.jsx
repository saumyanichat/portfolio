import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  ExternalLink, 
  Briefcase, 
  GraduationCap, 
  Menu, 
  X, 
  Download, 
  Code, 
  Award, 
  Terminal, 
  Send, 
  CheckCircle2, 
  FileDown
} from 'lucide-react';

/* ----------------------------------------------------
   SUB-COMPONENTS
   ---------------------------------------------------- */

// 1. Particle Canvas Background (Re-engineered in React)
const StarsBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particles = [];
    const maxParticles = 90;
    let animationFrameId;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Mouse position tracker
    let mouse = { x: null, y: null, radius: 130 };
    const handleMouseMove = (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.8;
        this.baseSpeedX = Math.random() * 0.3 - 0.15;
        this.baseSpeedY = Math.random() * 0.3 - 0.15;
        this.speedX = this.baseSpeedX;
        this.speedY = this.baseSpeedY;
        this.opacity = Math.random() * 0.4 + 0.2;
      }

      update() {
        // Interactive mouse gravity effect
        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            // Flee or attract - let's make it attract slightly towards mouse
            let force = (mouse.radius - distance) / mouse.radius;
            this.speedX += (dx / distance) * force * 0.05;
            this.speedY += (dy / distance) * force * 0.05;
          } else {
            // Return to base speed slowly
            this.speedX = this.speedX * 0.98 + this.baseSpeedX * 0.02;
            this.speedY = this.speedY * 0.98 + this.baseSpeedY * 0.02;
          }
        } else {
          this.speedX = this.speedX * 0.98 + this.baseSpeedX * 0.02;
          this.speedY = this.speedY * 0.98 + this.baseSpeedY * 0.02;
        }

        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce on borders
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`; // Neon violet glow
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
      }
    };
    init();

    const connect = () => {
      let maxDist = 120;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          let dx = particles[a].x - particles[b].x;
          let dy = particles[a].y - particles[b].y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            let opacity = (1 - dist / maxDist) * 0.12;
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`; // Indigo wireframes
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Cosmic glow radial overlay
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        10,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width
      );
      gradient.addColorStop(0, '#0c0b24');
      gradient.addColorStop(1, '#030014');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      connect();

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />;
};

// 2. Typing Effect for Roles
const Typewriter = ({ strings, speed = 70, delay = 1800 }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer;
    const index = loopNum % strings.length;
    const fullText = strings[index];

    const handleType = () => {
      if (!isDeleting) {
        setText(fullText.substring(0, text.length + 1));
        if (text === fullText) {
          timer = setTimeout(() => setIsDeleting(true), delay);
        } else {
          timer = setTimeout(handleType, speed);
        }
      } else {
        setText(fullText.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
          timer = setTimeout(handleType, 150);
        } else {
          timer = setTimeout(handleType, speed / 2);
        }
      }
    };

    timer = setTimeout(handleType, speed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, strings, speed, delay]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-purple to-cosmic-pink font-bold border-r-2 border-cosmic-purple animate-pulse pr-1">
      {text}
    </span>
  );
};

// 3. Count Up Numbers triggered on view
const CountUp = ({ end, decimals = 0, duration = 1.8 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const endValue = parseFloat(end);
    if (endValue === 0) return;
    const totalFrames = Math.round(duration * 60);
    const increment = endValue / totalFrames;
    let frame = 0;

    const animate = () => {
      frame++;
      start += increment;
      if (frame >= totalFrames) {
        setCount(endValue);
      } else {
        setCount(start);
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref} className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
      {count.toFixed(decimals)}
    </span>
  );
};

// 4. Skills list with SVGs and official URLs
const skillsList = [
  { name: 'Java', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'Spring Boot', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
  { name: 'Spring Security', iconUrl: 'https://cdn.simpleicons.org/springsecurity/005CAC' },
  { name: 'Hibernate', iconUrl: 'https://cdn.simpleicons.org/hibernate/59666C' },
  { name: 'MySQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'React', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Express.js', iconUrl: 'https://cdn.simpleicons.org/express/ffffff' },
  { name: 'MongoDB', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'JWT', iconUrl: 'https://cdn.simpleicons.org/jsonwebtokens/d9b233' },
  { name: 'Tailwind CSS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Streamlit', iconUrl: 'https://cdn.simpleicons.org/streamlit/FF4B4B' },
  { name: 'Google Gemini AI', iconUrl: 'https://cdn.simpleicons.org/googlegemini/8E75C2' },
  { 
    name: 'SpeechRecognition', 
    svg: (
      <svg viewBox="0 0 24 24" className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </svg>
    )
  },
  { 
    name: 'pyttsx3 (Text-to-Speech)', 
    svg: (
      <svg viewBox="0 0 24 24" className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
      </svg>
    )
  },
  { name: 'HTML5', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', iconUrl: 'https://cdn.simpleicons.org/github/ffffff' },
  { 
    name: 'REST API', 
    svg: (
      <svg viewBox="0 0 24 24" className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" y1="10" x2="6" y2="14" />
        <line x1="18" y1="10" x2="18" y2="14" />
      </svg>
    )
  },
  { name: 'Maven', iconUrl: 'https://cdn.simpleicons.org/apachemaven/C71A36' },
  { name: 'Cloudinary', iconUrl: 'https://cdn.simpleicons.org/cloudinary/3448C5' },
  { name: 'Render', iconUrl: 'https://cdn.simpleicons.org/render/46E3B7' }
];

/* ----------------------------------------------------
   MAIN APP COMPONENT
   ---------------------------------------------------- */
function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleHireMeClick = () => {
    try {
      navigator.clipboard.writeText("saumyanichat6@gmail.com");
    } catch (err) {
      console.warn("Clipboard copy blocked or failed:", err);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Monitor scroll for navbar styles
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      
      // Determine active section based on scroll position
      const sections = ['home', 'projects', 'skills', 'timeline'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Framer Motion presets
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  return (
    <div className="relative min-h-screen z-10 select-none">
      
      {/* 1. Dynamic Canvas Stars */}
      <StarsBackground />

      {/* 2. Glassmorphic Floating Header */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#030014]/65 backdrop-blur-xl border-b border-white/5 py-4 shadow-lg shadow-black/20' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3">
            <img src="/images/slogoimages.png" alt="Saumya Logo" className="w-10 h-10 object-contain rounded-full bg-white/5 p-1 border border-white/10" />
            <span className="font-sans font-bold text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
              Saumya Nichat
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {['home', 'projects', 'skills', 'timeline'].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                className={`text-sm font-medium tracking-wide transition-all capitalize relative ${
                  activeSection === sec ? 'text-cosmic-cyan font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {sec}
                {activeSection === sec && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -bottom-1.5 left-0 w-full h-[2px] bg-gradient-to-r from-cosmic-cyan to-cosmic-indigo"
                  />
                )}
              </a>
            ))}
            
            <a
              href="/I2K231260_SaumyaNichat_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-bold rounded-full bg-gradient-to-r from-cosmic-indigo to-cosmic-purple text-white shadow-md shadow-cosmic-indigo/30 hover:brightness-110 hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
            >
              Resume <Download size={13} />
            </a>
          </nav>

          {/* Mobile hamburger toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* 3. Mobile Slide-out Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed top-0 right-0 w-[280px] h-screen bg-[#030014]/95 backdrop-blur-2xl z-40 border-l border-white/10 flex flex-col justify-center gap-8 p-8 shadow-2xl"
          >
            {['home', 'projects', 'skills', 'timeline'].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg font-bold tracking-wider capitalize ${
                  activeSection === sec ? 'text-cosmic-cyan border-l-2 border-cosmic-cyan pl-3' : 'text-slate-400 pl-3'
                }`}
              >
                {sec}
              </a>
            ))}
            <a
              href="/I2K231260_SaumyaNichat_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-cosmic-indigo to-cosmic-purple text-white font-bold text-center flex items-center justify-center gap-2 shadow-lg shadow-cosmic-indigo/20"
            >
              Download Resume <FileDown size={18} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Hero Section */}
      <section id="home" className="pt-36 pb-20 md:pt-48 md:pb-28 flex items-center min-h-[90vh]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-8 items-center w-full">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col gap-6"
          >
            <span className="text-xs md:text-sm font-semibold tracking-[0.18em] text-cosmic-cyan uppercase bg-cosmic-cyan/10 px-3 py-1.5 rounded-full w-fit border border-cosmic-cyan/20">
              Welcome to my portfolio
            </span>
            <h1 className="text-4xl md:text-6xl tracking-tight leading-tight">
              Hi! I'm <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cosmic-indigo via-cosmic-purple to-cosmic-pink">Saumya Nichat</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-slate-300">
              I am <Typewriter strings={[
                "Software Engineer",
                "Backend Engineer",
                "Full Stack Developer",
                "Java developer",
                "Spring Boot Developer",
                "Competitive Programmer",
                "Problem Solver",
                "System Designer",
                "REST API Architect",
                "Cloud Learner",
                "Tech Explorer"
              ]} />
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-lg text-sm md:text-base">
              I’m a passionate full-stack developer and Information Technology student at Pune Institute of Computer Technology (PICT). I specialize in creating optimized backend services in Spring Boot and Java, building intelligence with Gemini API integrations, and designing modern, highly animated user interfaces.
            </p>
            <div className="flex gap-4 items-center mt-2">
              <a 
                href="mailto:saumyanichat6@gmail.com" 
                onClick={handleHireMeClick}
                className="px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-cosmic-indigo to-cosmic-purple text-white shadow-lg shadow-cosmic-indigo/35 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-cosmic-purple/40 transition-all flex items-center gap-1.5 text-sm md:text-base"
              >
                Hire Me <Send size={15} />
              </a>
              <a 
                href="/I2K231260_SaumyaNichat_Resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-6 py-3 rounded-full font-semibold border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 transition-all flex items-center gap-1.5 text-sm md:text-base"
              >
                Get Resume <Download size={15} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
            className="flex justify-center relative items-center"
          >
            {/* Pulsing Backlight */}
            <div className="absolute w-[240px] h-[240px] md:w-[320px] md:h-[320px] rounded-full bg-gradient-to-tr from-cosmic-indigo to-cosmic-purple filter blur-[60px] opacity-25 animate-pulse-slow z-0 pointer-events-none" />
            
            {/* Spinning Neon Rings */}
            <div className="absolute w-[270px] h-[270px] md:w-[350px] md:h-[350px] rounded-full border border-dashed border-cosmic-purple/35 animate-[spin_40s_linear_infinite] pointer-events-none" />
            <div className="absolute w-[290px] h-[290px] md:w-[370px] md:h-[370px] rounded-full border border-double border-cosmic-pink/15 animate-[spin_60s_linear_infinite_reverse] pointer-events-none" />

            {/* Avatar container */}
            <div className="w-[240px] h-[240px] md:w-[310px] md:h-[310px] rounded-full overflow-hidden border-2 border-white/10 relative z-10 shadow-2xl hover:border-cosmic-indigo/50 transition-all duration-500">
              <img src="/images/developer_avatar.png" alt="Saumya Nichat Avatar" className="w-full h-full object-cover hover:scale-105 transition-all duration-700" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Stats Counters Section */}
      <section className="py-12 bg-white/[0.01] border-y border-white/5 relative">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          
          <div className="flex flex-col items-center text-center p-4 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-md">
            <Code className="text-cosmic-cyan mb-2" size={24} />
            <h3 className="text-3xl font-extrabold">
              <CountUp end={4} />+
            </h3>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Core Projects</p>
          </div>

          <div className="flex flex-col items-center text-center p-4 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-md">
            <Terminal className="text-cosmic-pink mb-2" size={24} />
            <h3 className="text-3xl font-extrabold">
              <CountUp end={700} />+
            </h3>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">DSA Solved</p>
          </div>

          <div className="flex flex-col items-center text-center p-4 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-md">
            <Briefcase className="text-cosmic-indigo mb-2" size={24} />
            <h3 className="text-3xl font-extrabold">
              <CountUp end={1} />
            </h3>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Internship</p>
          </div>

          <div className="flex flex-col items-center text-center p-4 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-md">
            <GraduationCap className="text-cosmic-purple mb-2" size={24} />
            <h3 className="text-3xl font-extrabold">
              <CountUp end={9.36} decimals={2} />
            </h3>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">B.Tech CGPA</p>
          </div>

        </div>
      </section>

      {/* 6. Projects Section */}
      <section id="projects" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">My Projects</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cosmic-indigo to-cosmic-purple mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 mt-4 text-sm md:text-base max-w-lg mx-auto">
              A showcase of recent full-stack applications, AI integrations, and verified tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Project 1 */}
            {/* DEPLOYED_LINK_PLACEHOLDER: Replace '#' with your actual deployed link for Project 1 */}
            <div 
              onClick={() => window.open("https://binary-stack-technologies.vercel.app/", "_blank")}
              className="group block cursor-pointer"
            >
              <motion.article 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cosmic-purple/40 hover:bg-cosmic-indigo/[0.03] transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-cosmic-indigo/5 filter blur-3xl opacity-50 z-0 pointer-events-none" />
                <span className="absolute -top-4 -right-2 text-7xl font-black text-white/[0.01] group-hover:text-cosmic-purple/5 transition-all duration-300 select-none">
                  01
                </span>
                
                <div className="relative z-10 flex flex-col h-full">
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-cosmic-cyan transition-colors mb-4 pr-12 leading-snug">
                    Online Coaching Enrollment Platform
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    A production-ready online coaching platform that streamlines course management and student enrollment. Features secure JWT and Google OAuth authentication, Razorpay payment integration, role-based access control, searchable course catalogs, and automated PDF receipt generation for a seamless learning experience.
                  </p>
                  
                  {/* Skill Badge Logos */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/html-5_919827.png" title="HTML5" alt="HTML" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/css_919826.png" title="CSS3" alt="CSS" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/js_5968292.png" title="JavaScript" alt="JS" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/nodee.png" title="Spring Boot (Java Backend equivalent)" alt="Spring" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/mysqql.png" title="MySQL" alt="MySQL" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/vercel.webp" title="Vercel" alt="Vercel" />
                  </div>

                  <div className="flex gap-4 items-center" onClick={(e) => e.stopPropagation()}>
                    <a href="https://github.com/Shreyashnathe/binaryStack-Technologies" target="_blank" className="text-slate-400 hover:text-white flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Source">
                      <Github size={15} /> Source
                    </a>
                    <a href="https://binary-stack-technologies.vercel.app/" target="_blank" className="text-slate-400 hover:text-cosmic-purple flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Live">
                      <ExternalLink size={15} /> Live Link
                    </a>
                  </div>
                </div>
              </motion.article>
            </div>

            {/* Project 2 */}
            {/* DEPLOYED_LINK_PLACEHOLDER: Replace '#' with your actual deployed link for Project 2 --> */}
            <div 
              onClick={() => window.open("https://treasurer-nss.vercel.app/", "_blank")}
              className="group block cursor-pointer"
            >
              <motion.article 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cosmic-purple/40 hover:bg-cosmic-indigo/[0.03] transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-cosmic-indigo/5 filter blur-3xl opacity-50 z-0 pointer-events-none" />
                <span className="absolute -top-4 -right-2 text-7xl font-black text-white/[0.01] group-hover:text-cosmic-purple/5 transition-all duration-300 select-none">
                  02
                </span>
                
                <div className="relative z-10 flex flex-col h-full">
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-cosmic-cyan transition-colors mb-4 pr-12 leading-snug">
                    NSS Treasurer – AI-Powered Finance Management System
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    A full-stack AI-powered finance management platform for tracking income, expenses, budgets, and multiple accounts. Features intelligent receipt scanning with Gemini AI, recurring transaction automation, budget alerts, secure authentication, and real-time financial insights to simplify personal finance management.
                  </p>
                  
                  {/* Skill Badge Logos */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/html-5_919827.png" title="HTML5" alt="HTML" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/css_919826.png" title="CSS3" alt="CSS" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/js_5968292.png" title="JavaScript" alt="JS" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/react.png" title="React.js" alt="React" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/vercel.webp" title="PostgreSQL Deploy" alt="PostgreSQL" />
                  </div>

                  <div className="flex gap-4 items-center" onClick={(e) => e.stopPropagation()}>
                    <a href="https://github.com/saumyanichat/Treasurer-NSS" target="_blank" className="text-slate-400 hover:text-white flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Source">
                      <Github size={15} /> Source
                    </a>
                    <a href="https://treasurer-nss.vercel.app/" target="_blank" className="text-slate-400 hover:text-cosmic-purple flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Live">
                      <ExternalLink size={15} /> Live Link
                    </a>
                  </div>
                </div>
              </motion.article>
            </div>

            {/* Project 3 */}
            {/* DEPLOYED_LINK_PLACEHOLDER: Replace '#' with your actual deployed link for Project 3 */}
            <div 
              onClick={() => window.open("https://buddygpt-ai-assistant07.streamlit.app/", "_blank")}
              className="group block cursor-pointer"
            >
              <motion.article 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cosmic-purple/40 hover:bg-cosmic-indigo/[0.03] transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-cosmic-indigo/5 filter blur-3xl opacity-50 z-0 pointer-events-none" />
                <span className="absolute -top-4 -right-2 text-7xl font-black text-white/[0.01] group-hover:text-cosmic-purple/5 transition-all duration-300 select-none">
                  03
                </span>
                
                <div className="relative z-10 flex flex-col h-full">
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-cosmic-cyan transition-colors mb-4 pr-12 leading-snug">
                    SupportiveGPT – AI Mental Health Companion
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    An AI-powered mental health companion that provides personalized emotional support through context-aware conversations and resource recommendations. Features mood detection, chatbot assistance, secure user authentication, OTP-based recovery, and cloud deployment for reliable access across devices.
                  </p>
                  
                  {/* Skill Badge Logos */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/html-5_919827.png" title="HTML5" alt="HTML" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/css_919826.png" title="CSS3" alt="CSS" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/js_5968292.png" title="JavaScript" alt="JS" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/mysqql.png" title="MySQL Database" alt="MySQL" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/reinder.png" title="Render Deployment" alt="Render" />
                  </div>

                  <div className="flex gap-4 items-center" onClick={(e) => e.stopPropagation()}>
                    <a href="https://github.com/saumyanichat/buddyGPT" target="_blank" className="text-slate-400 hover:text-white flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Source">
                      <Github size={15} /> Source
                    </a>
                    <a href="https://buddygpt-ai-assistant07.streamlit.app/" target="_blank" className="text-slate-400 hover:text-cosmic-purple flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Live">
                      <ExternalLink size={15} /> Live Link
                    </a>
                  </div>
                </div>
              </motion.article>
            </div>

            {/* Project 4 */}
            {/* DEPLOYED_LINK_PLACEHOLDER: Replace '#' with your actual deployed link for Project 4 */}
            <div 
              onClick={() => window.open("https://internship-seven-psi.vercel.app/", "_blank")}
              className="group block cursor-pointer"
            >
              <motion.article 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cosmic-purple/40 hover:bg-cosmic-indigo/[0.03] transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-cosmic-indigo/5 filter blur-3xl opacity-50 z-0 pointer-events-none" />
                <span className="absolute -top-4 -right-2 text-7xl font-black text-white/[0.01] group-hover:text-cosmic-purple/5 transition-all duration-300 select-none">
                  04
                </span>
                
                <div className="relative z-10 flex flex-col h-full">
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-cosmic-cyan transition-colors mb-4 pr-12 leading-snug">
                    Eventify – Unified Event Management Platform
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                    A full-stack event management platform that streamlines campus competitions from registration to final results. Features include role-based workflows for coordinators, participants, and judges, rubric-based evaluations, team submissions, real-time notifications, analytics dashboards, and auto-generated verifiable PDF certificates.
                  </p>
                  
                  {/* Skill Badge Logos */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/react.png" title="React" alt="React" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/Tailwind_CSS_Logo.svg.png" title="Tailwind CSS" alt="Tailwind" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/nodee.png" title="NodeJS" alt="Node" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/expresss.webp" title="ExpressJS" alt="Express" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/mongoogog.png" title="MongoDB" alt="Mongo" />
                    <img className="w-7 h-7 object-contain bg-white/5 p-1 rounded-md border border-white/10 hover:translate-y-[-2px] transition-all" src="/images/vercel.webp" title="Vercel" alt="Vercel" />
                  </div>

                  <div className="flex gap-4 items-center" onClick={(e) => e.stopPropagation()}>
                    <a href="https://github.com/saumyanichat/Event-Management-Platform" target="_blank" className="text-slate-400 hover:text-white flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Source">
                      <Github size={15} /> Source
                    </a>
                    <a href="https://internship-seven-psi.vercel.app/" target="_blank" className="text-slate-400 hover:text-cosmic-purple flex items-center gap-1.5 text-xs font-semibold" rel="noopener noreferrer" title="View Live">
                      <ExternalLink size={15} /> Live Link
                    </a>
                  </div>
                </div>
              </motion.article>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Skills / Tech Stack Section */}
      <section id="skills" className="py-20 md:py-28 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">My Tech Stack</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cosmic-indigo to-cosmic-purple mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 mt-4 text-sm md:text-base max-w-lg mx-auto">
              Technologies, libraries, databases, and APIs I rely on to build high-performance software.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-4xl mx-auto text-center flex flex-col gap-4"
            >
              <h3 className="text-2xl font-bold tracking-tight leading-snug">
                Bridging Academic Integrity and Production Engineering
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base text-justify md:text-center">
                Hi, I'm Saumya Nichat — a developer who enjoys building secure and highly optimized products. Using structured software engineering patterns, I design systems that scale without lagging. I enjoy writing clean REST APIs in Spring Boot, JWT role token authorization structures, and database version migration schemas with MySQL and PostgreSQL. I leverage Google Gemini's AI model capabilities to write automated receipt scanning workflows. Additionally, having worked through 600+ complex programming challenges on LeetCode and Codeforces, I apply sound logic patterns to debug code quickly.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-4 mt-4 justify-center"
            >
              {skillsList.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex flex-col items-center justify-center text-center p-4 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-cosmic-purple/40 hover:bg-white/[0.03] hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:-translate-y-1 transition-all duration-300 backdrop-blur-md"
                >
                  {skill.svg ? (
                    <div className="w-10 h-10 flex items-center justify-center mb-2">{skill.svg}</div>
                  ) : (
                    <img src={skill.iconUrl} alt={skill.name} className="w-10 h-10 object-contain mb-2" />
                  )}
                  <p className="text-xs text-slate-400 font-medium tracking-wide leading-tight mt-1">{skill.name}</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* 8. Education & Experience Timeline Section */}
      <section id="timeline" className="py-20 md:py-28 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Timeline & Journey</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cosmic-indigo to-cosmic-purple mx-auto mt-4 rounded-full" />
            <p className="text-slate-400 mt-4 text-sm md:text-base max-w-lg mx-auto">
              A look into my academic progress, internship roles, and student achievements.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Central timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[3px] bg-gradient-to-b from-cosmic-indigo via-cosmic-purple to-cosmic-pink transform -translate-x-1/2 rounded-full" />

            {/* Timeline Cards */}
            <div className="space-y-12">
              
              {/* Item 1 */}
              <div className="relative flex flex-col md:flex-row items-start md:justify-between w-full">
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-[#030014] border-2 border-cosmic-indigo flex items-center justify-center text-white z-10 shadow-lg shadow-cosmic-indigo/50">
                  <Briefcase size={12} />
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 md:text-right">
                  <span className="text-xs font-semibold text-cosmic-cyan block mb-1">May 2026 – June 2026</span>
                  <h3 className="text-lg font-bold text-white">Backend Developer Intern</h3>
                  <h4 className="text-sm font-semibold text-cosmic-purple">BinaryStack Technologies (Remote)</h4>
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 mt-2 md:mt-0">
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Engineered coaching platform backend from scratch. Configured token validation middleware security, Razorpay transaction modules, credentials social login, and paginated keyword queries.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="relative flex flex-col md:flex-row items-start md:justify-between w-full">
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-[#030014] border-2 border-cosmic-purple flex items-center justify-center text-white z-10 shadow-lg shadow-cosmic-purple/50">
                  <GraduationCap size={12} />
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 md:text-right md:order-2">
                  <span className="text-xs font-semibold text-cosmic-cyan block mb-1">Aug 2023 – Expected May 2027</span>
                  <h3 className="text-lg font-bold text-white">B.Tech in Information Technology</h3>
                  <h4 className="text-sm font-semibold text-cosmic-purple">Pune Institute of Computer Technology (PICT)</h4>
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 mt-2 md:mt-0 md:order-1 md:text-right">
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Pursuing B.Tech degree with a current CGPA of 9.36/10.0. Recipient of Cybage Khushboo Academic Scholarship. Promoted to Data & Management Head for PICT NSS.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="relative flex flex-col md:flex-row items-start md:justify-between w-full">
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-[#030014] border-2 border-cosmic-pink flex items-center justify-center text-white z-10 shadow-lg shadow-cosmic-pink/50">
                  <Award size={12} />
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 md:text-right">
                  <span className="text-xs font-semibold text-cosmic-cyan block mb-1">June 2021 – March 2023</span>
                  <h3 className="text-lg font-bold text-white">Higher Secondary Schooling (HSC)</h3>
                  <h4 className="text-sm font-semibold text-cosmic-purple">Mauli Jr. College of Science, Akola</h4>
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 mt-2 md:mt-0">
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Finished senior high school exams focusing on physics, chemistry, mathematics, and computers. Graduated with honors, scoring 85.33%.
                  </p>
                </div>
              </div>

              {/* Item 4 */}
              <div className="relative flex flex-col md:flex-row items-start md:justify-between w-full">
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-[#030014] border-2 border-cosmic-cyan flex items-center justify-center text-white z-10 shadow-lg shadow-cosmic-cyan/50">
                  <Award size={12} />
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 md:text-right md:order-2">
                  <span className="text-xs font-semibold text-cosmic-cyan block mb-1">Completed April 2021</span>
                  <h3 className="text-lg font-bold text-white">Secondary Schooling (SSC)</h3>
                  <h4 className="text-sm font-semibold text-cosmic-purple">Sitabai Sangai Highschool Anjangaon Surji, Amravati</h4>
                </div>
                <div className="w-full md:w-[45%] pl-12 md:pl-0 mt-2 md:mt-0 md:order-1 md:text-right">
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Graduated with outstanding marks, scoring 92.40% in standard class assessments.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Toast Alert */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-2xl bg-[#0f172a]/95 border border-emerald-500/30 backdrop-blur-xl flex items-center gap-3 max-w-sm"
          >
            <CheckCircle2 className="text-emerald-500 flex-shrink-0" size={18} />
            <div>
              <p className="text-xs font-semibold text-slate-200 uppercase tracking-wide">Email Copied</p>
              <p className="text-xs text-slate-400 mt-0.5">saumyanichat6@gmail.com copied to clipboard!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10. Footer Section */}
      <footer className="py-8 bg-[#030014] border-t border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">&copy; 2026 Saumya Nichat. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#home" className="text-xs text-slate-400 hover:text-slate-200">Home</a>
            <a href="#projects" className="text-xs text-slate-400 hover:text-slate-200">Projects</a>
            <a href="#skills" className="text-xs text-slate-400 hover:text-slate-200">Skills</a>
            <a href="#timeline" className="text-xs text-slate-400 hover:text-slate-200">Timeline</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
