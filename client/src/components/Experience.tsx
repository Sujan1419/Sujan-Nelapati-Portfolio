import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
  technologies: string[];
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    role: 'Cybersecurity Associate | SOC & VAPT',
    company: 'SynthoQuest Pvt. Ltd.',
    location: 'Guntur, India',
    duration: 'Nov 2024–Present',
    current: true,
    description: [
      'Conduct hands-on PT across web, API, and network targets DAILY using Burp Suite and Metasploit, proving exploitation beyond automated scans.',
      'Document ALL findings with precise CVSS v3.1 severity ratings and structured remediation roadmaps—because finding the bug is only 10% of the job.',
      'Integrate threat intelligence feeds from VirusTotal and AbuseIPDB to enrich alert data and separate critical signals from the noise.',
      'Produce structured vulnerability reports strictly aligned to OWASP Testing Guide and NIST standards.',
    ],
    technologies: ['Burp Suite', 'Nmap', 'Metasploit', 'Splunk', 'CVSS v3.1', 'NIST CSF'],
  },
  {
    role: 'Cybersecurity Trainee',
    company: 'SynthoQuest Pvt. Ltd.',
    location: 'Guntur, India',
    duration: 'May 2024–Oct 2024',
    description: [
      'Designed and delivered 50+ VAPT training labs covering OWASP Top 10 attack classes to scale team knowledge.',
      'Built and maintained controlled lab environments simulating real-world targets for repeatable, destructive assessments.',
      'Engineered complex attack scenarios for SQLi, XSS, and IDOR, mapping every move to MITRE ATT&CK TTPs.',
      'Completed 200+ hours of relentless practical training in ethical hacking, network security, and VAPT methodologies.',
    ],
    technologies: ['Kali Linux', 'Wireshark', 'OWASP Top 10', 'MITRE ATT&CK'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 matrix-bg opacity-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-accent font-mono text-sm mb-4 tracking-widest">
            &gt; PROFESSIONAL JOURNEY
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-foreground/80">
            Impact narratives and the scar tissue earned from defending and breaking real systems.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-12 last:mb-0">
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-32 bg-gradient-to-b from-accent to-transparent"></div>
              )}

              {/* Timeline dot */}
              <div className="absolute left-0 top-0 w-12 h-12 bg-background border-2 border-accent rounded-full flex items-center justify-center neon-glow">
                <Briefcase className="text-accent" size={20} />
              </div>

              {/* Content */}
              <div className="ml-20 cyber-card">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                    <p className="text-accent font-semibold">{exp.company}</p>
                  </div>
                  {exp.current && (
                    <div className="inline-block px-3 py-1 bg-accent/20 border border-accent rounded-full">
                      <span className="text-accent text-sm font-semibold">Currently Working</span>
                    </div>
                  )}
                </div>

                {/* Meta Info */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6 text-foreground/70 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-accent" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-accent" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-3 mb-6">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-foreground/80">
                      <span className="text-accent mt-1">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs font-mono text-accent hover:bg-accent/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
