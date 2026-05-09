import { useState } from 'react';

interface SkillCategory {
  name: string;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Offensive Security / Pen Testing',
    skills: ['Web/API/Network/Infrastructure PT', 'Gray/Black Box Testing', 'OWASP Top 10', 'OWASP IoT Top 10', 'Burp Suite', 'Nessus', 'Nmap', 'Metasploit', 'Kali Linux', 'Postman'],
    color: 'from-accent to-cyan-400',
  },
  {
    name: 'Defensive Security / SOC Ops',
    skills: ['Splunk (SIEM)', 'Log Analysis & Alert Triage', 'Incident Response (PICERL)', 'IOC/IOA Identification', 'Wireshark & PCAP Analysis', 'Threat Intelligence'],
    color: 'from-primary to-blue-500',
  },
  {
    name: 'Scripting & Automation',
    skills: ['Python (Automation & Exploit Validation)', 'Flask (Dashboards)', 'TCP/IP & HTTP/S', 'DNS & SSH', 'SMB & SNMP'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Platforms & Infrastructure',
    skills: ['Kali Linux', 'Ubuntu', 'Windows Server', 'Active Directory'],
    color: 'from-orange-500 to-red-500',
  },
  {
    name: 'Frameworks & Standards',
    skills: ['OWASP Testing Guide', 'CVSS v3.1', 'MITRE ATT&CK', 'NIST CSF', 'CVE Analysis'],
    color: 'from-green-500 to-emerald-500',
  },
];

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

  return (
    <section id="skills" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background with skills pattern */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663609162521/6qQCw2y9CYftBiTsSPQ9B7/skills-section-bg-hbW5QyZnRWn4sfmsTBZxyp.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-background/50 backdrop-blur-sm"></div>
      </div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-accent font-mono text-sm mb-4 tracking-widest">
            &gt; TECHNICAL ARSENAL
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-foreground/80">
            Comprehensive skill set across SOC operations, penetration testing, security frameworks,
            and advanced cybersecurity tools.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="cyber-card group cursor-pointer"
              onMouseEnter={() => setHoveredCategory(index)}
              onMouseLeave={() => setHoveredCategory(null)}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Category Header */}
              <div className="mb-6">
                <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${category.color} bg-clip-text text-transparent font-semibold text-sm mb-3`}>
                  {category.name}
                </div>
                <h3 className="text-xl font-semibold">{category.name}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      transitionDelay: `${skillIndex * 50}ms`,
                    }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}></div>
                    <span className="text-foreground/80 text-sm">{skill}</span>
                  </div>
                ))}
              </div>

              {/* Hover effect background */}
              {hoveredCategory === index && (
                <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${category.color} opacity-5 -z-10`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Proficiency Levels */}
        <div className="mt-16 cyber-card">
          <h3 className="text-2xl font-semibold mb-8">Proficiency Levels</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                level: 'Expert',
                description: 'Splunk, Burp Suite, MITRE ATT&CK, Threat Analysis',
                color: 'from-accent to-cyan-400',
              },
              {
                level: 'Advanced',
                description: 'Python, Nmap, Wireshark, OWASP, Network Security',
                color: 'from-primary to-blue-500',
              },
              {
                level: 'Intermediate',
                description: 'Metasploit, Nessus, Bash, Malware Analysis',
                color: 'from-purple-500 to-pink-500',
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className={`text-3xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2`}>
                  {item.level}
                </div>
                <p className="text-foreground/70 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
