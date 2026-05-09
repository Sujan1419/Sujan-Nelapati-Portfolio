import { Github, ExternalLink, Shield, Zap, Lock } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  threatModel: string[];
  icon: React.ReactNode;
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: 'USB Sentinel AI X',
    description:
      'Real-Time SOC Detection Pipeline. Deep behavioral analysis of USB microcontrollers. Built because existing endpoint agents were blind to custom HID payloads.',
    features: [
      'Processes 100+ events/minute',
      'Rule-based IOC pattern matching engine',
      'Minimizes false positives',
      'Flask dashboard for instant visual alerting',
      'Automatic device blocking',
    ],
    technologies: ['Python', 'Flask', 'Splunk', 'Machine Learning', 'USB Security'],
    threatModel: ['Malware propagation', 'Data exfiltration', 'Unauthorized access', 'Supply chain attacks'],
    icon: <Shield className="text-accent" size={24} />,
    github: '#',
    demo: '#',
  },
  {
    title: 'SOHO Router Infrastructure Penetration Testing',
    description:
      'I spent 14 hours on a Sunday chaining an XXE to SSRF to RCE in a router firmware because the vendor\'s disclosure timeline was 180 days and I wanted to understand the full blast radius before reporting.',
    features: [
      'Full-scope infrastructure PT',
      'Real-world vulnerability discovery',
      'Port scanning & service enumeration',
      'Firmware analysis',
      'Mapped findings to MITRE ATT&CK TTPs',
    ],
    technologies: ['Nmap', 'Burp Suite', 'Metasploit', 'CVSS v3.1', 'MITRE ATT&CK'],
    threatModel: ['Unauthorized access', 'Network eavesdropping', 'Man-in-the-middle attacks', 'Configuration flaws'],
    icon: <Zap className="text-primary" size={24} />,
    github: '#',
    demo: '#',
  },
  {
    title: 'Automated VAPT Framework for CCTV & DVR Systems',
    description:
      'A framework born from the scar tissue of manual testing. Modular pipeline encompassing automated service discovery, misconfiguration detection, and credential attacks.',
    features: [
      'Reduced IoT security assessment time',
      'Automated service discovery',
      'False-positive validation across firmwares',
      'OWASP IoT Top 10 compliance mapping',
      'CVSS v3.1 severity ratings',
    ],
    technologies: ['Python', 'Nmap', 'OWASP IoT Top 10', 'Automation'],
    threatModel: ['Unauthorized access', 'Data interception', 'Firmware exploitation', 'Default credentials'],
    icon: <Lock className="text-purple-400" size={24} />,
    github: '#',
    demo: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 matrix-bg opacity-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-accent font-mono text-sm mb-4 tracking-widest">
            &gt; PORTFOLIO SHOWCASE
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-foreground/80">
            War stories and deep technical dives into the systems I've broken, analyzed, and secured.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="cyber-card overflow-hidden"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left side - Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Header */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg">{project.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-foreground/80">{project.description}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-sm font-semibold text-accent mb-3 uppercase tracking-widest">Key Features</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-foreground/80 text-sm">
                          <span className="text-accent">▸</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Threat Model */}
                  <div>
                    <h4 className="text-sm font-semibold text-accent mb-3 uppercase tracking-widest">Threat Model</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.threatModel.map((threat, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-destructive/10 border border-destructive/30 rounded-full text-xs text-destructive"
                        >
                          {threat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4">
                    {project.github && (
                      <a
                        href={project.github}
                        className="inline-flex items-center gap-2 px-4 py-2 border border-accent/50 text-foreground/80 rounded-lg hover:bg-accent/10 hover:border-accent transition-all duration-300"
                      >
                        <Github size={18} />
                        <span className="text-sm font-medium">View Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent text-accent rounded-lg hover:bg-accent/30 transition-all duration-300"
                      >
                        <ExternalLink size={18} />
                        <span className="text-sm font-medium">View Demo</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right side - Technologies */}
                <div className="lg:col-span-1">
                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-6 h-full">
                    <h4 className="text-sm font-semibold text-accent mb-4 uppercase tracking-widest">Tech Stack</h4>
                    <div className="space-y-2">
                      {project.technologies.map((tech, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-2 bg-background/50 border border-accent/20 rounded text-sm font-mono text-foreground/80 hover:border-accent/50 hover:bg-accent/5 transition-all"
                        >
                          {tech}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
