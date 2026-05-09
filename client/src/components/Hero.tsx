import { useState, useEffect } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { RESUMES } from '../config/links';

const roles = ['SOC Analyst', 'VAPT Specialist', 'Penetration Tester', 'Threat Hunter'];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === role) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
    } else {
      const nextText = isDeleting
        ? role.substring(0, displayText.length - 1)
        : role.substring(0, displayText.length + 1);
      timeout = setTimeout(() => setDisplayText(nextText), isDeleting ? 50 : 100);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background with generated image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663609162521/6qQCw2y9CYftBiTsSPQ9B7/hero-cyberpunk-bg-juV9fcGqCtnsHzvSjZ4tiz.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-background/40 backdrop-blur-sm"></div>
      </div>

      {/* Matrix grid overlay */}
      <div className="absolute inset-0 z-0 matrix-bg opacity-20"></div>

      {/* Content */}
      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
        {/* Left side - Text content */}
        <div className="space-y-8 animate-fade-in">
          <div>
            <p className="text-accent font-mono text-sm mb-4 tracking-widest uppercase">
              &gt; I break things so they can't be broken by people who matter
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Sujan Nelapati
            </h1>
            <div className="inline-block mb-4 px-3 py-1 bg-accent/20 border border-accent text-accent text-sm font-bold uppercase tracking-widest rounded neon-glow animate-pulse">
              [Available Now: Immediate Joiner]
            </div>
            <div className="h-16 mb-6">
              <div className="text-2xl md:text-3xl font-mono text-accent">
                {displayText}
                <span className="animate-pulse">|</span>
              </div>
            </div>
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed max-w-lg">
              <p>
                I spend a lot of time thinking about why attacks succeed and why detections fail. Finding a SQL injection in 2026 is not just a vulnerability report to me — it is evidence of broken development practices, weak validation pipelines, and defensive gaps that should have been eliminated years ago.
              </p>
              <p>
                My interest in cybersecurity sits between red-team tradecraft and blue-team engineering. I enjoy identifying vulnerabilities, but I am equally interested in understanding how attackers evade visibility, how defenders miss indicators, and how better detection logic, telemetry, and engineering decisions can reduce that gap.
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-accent text-background font-semibold rounded-lg hover:shadow-lg neon-glow-hover transition-all duration-300 group"
            >
              Contact Me
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-3 border border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 neon-border-hover transition-all duration-300"
            >
              View Projects
            </a>
            <div className="relative">
              <details className="group">
                <summary className="list-none inline-flex items-center justify-center px-8 py-3 border border-accent/50 text-foreground/80 font-semibold rounded-lg hover:border-accent hover:text-accent transition-all duration-300 cursor-pointer select-none">
                  <Download size={20} className="mr-2" />
                  Resume
                  <span className="ml-2 text-foreground/60 group-hover:text-accent transition-colors">▾</span>
                </summary>
                <div className="absolute right-0 mt-2 w-48 cyber-card p-2 border border-accent/30 bg-background/95 backdrop-blur-sm">
                  <a
                    href={RESUMES.soc.url}
                    download={RESUMES.soc.download}
                    target="_blank"
                    rel="noreferrer"
                    className="block px-3 py-2 rounded-md text-sm text-foreground/80 hover:text-accent hover:bg-accent/10 transition-colors"
                  >
                    {RESUMES.soc.label}
                  </a>
                  <a
                    href={RESUMES.vapt.url}
                    download={RESUMES.vapt.download}
                    target="_blank"
                    rel="noreferrer"
                    className="block px-3 py-2 rounded-md text-sm text-foreground/80 hover:text-accent hover:bg-accent/10 transition-colors"
                  >
                    {RESUMES.vapt.label}
                  </a>
                </div>
              </details>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-accent/20">
            <div>
              <p className="text-2xl font-bold text-accent">1.5+</p>
              <p className="text-sm text-foreground/60">Years Hands-On</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent">50+</p>
              <p className="text-sm text-foreground/60">VAPT Labs Built</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent">200+</p>
              <p className="text-sm text-foreground/60">Training Hours</p>
            </div>
          </div>
        </div>

        {/* Right side - Accent pattern */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-square">
            <div
              className="absolute inset-0 rounded-2xl border-2 border-accent/30 neon-glow"
              style={{
                backgroundImage:
                  'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663609162521/6qQCw2y9CYftBiTsSPQ9B7/accent-pattern-01-KEmUPX7ubRe6tdsghNzrHg.webp)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
