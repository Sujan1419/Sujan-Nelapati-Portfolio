import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { RESUMES } from '../config/links';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-accent/20 bg-background/50 backdrop-blur-sm">
      <div className="container py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                <span className="text-background font-bold text-sm">SN</span>
              </div>
              <span className="font-bold text-lg gradient-text">Sujan</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Cybersecurity professional specializing in SOC operations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2">
              {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-foreground/60 hover:text-accent transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2">
              {[
                { label: RESUMES.soc.label, url: RESUMES.soc.url, download: RESUMES.soc.download },
                { label: RESUMES.vapt.label, url: RESUMES.vapt.url, download: RESUMES.vapt.download },
                { label: 'GitHub', url: '#' },
                { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sujan-nelapati/' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    download={item.download}
                    target={item.download ? '_blank' : undefined}
                    rel={item.download ? 'noreferrer' : undefined}
                    className="text-foreground/60 hover:text-accent transition-colors text-sm inline-flex items-center gap-1"
                  >
                    {item.label}
                    <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: Github, url: '#', label: 'GitHub' },
                { icon: Linkedin, url: 'https://www.linkedin.com/in/sujan-nelapati/', label: 'LinkedIn' },
                { icon: Mail, url: 'mailto:nelapatisujan619@gmail.com', label: 'Email' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    className="w-10 h-10 rounded-lg border border-accent/30 flex items-center justify-center hover:bg-accent/10 hover:border-accent transition-all duration-300"
                    title={social.label}
                  >
                    <Icon size={18} className="text-accent" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent/20 pt-8">
          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-foreground/60 text-sm">
              © {currentYear} Sujan Nelapati. All rights reserved.
            </p>
            <div className="flex gap-6 text-foreground/60 text-sm">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

          {/* Credit */}
          <div className="mt-6 pt-6 border-t border-accent/10 text-center text-foreground/50 text-xs">
            <p>
              Crafted with{' '}
              <span className="text-accent">▸</span> using React, Tailwind CSS, and modern web technologies
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
