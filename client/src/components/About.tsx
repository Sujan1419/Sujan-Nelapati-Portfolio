import { Shield, Target, Zap, Lock } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Shield,
      title: 'SOC Operations',
      description: 'I don\'t just monitor SIEM dashboards; I build detection engineering pipelines that separate signal from the noise.',
    },

    {
      icon: Zap,
      title: 'Penetration Testing',
      description: 'I don\'t just run automated scans. I chain logic flaws and misconfigurations to demonstrate actual business impact.',
    },
    {
      icon: Lock,
      title: 'Security Automation',
      description: 'I write Python not because it\'s on job descriptions, but because I got tired of repetitive manual testing and built custom tools.',
    },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 matrix-bg opacity-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-accent font-mono text-sm mb-4 tracking-widest">
            &gt; ABOUT ME
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Driven by an{' '}
            <span className="gradient-text">Unhealthy Obsession</span>
          </h2>
          <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
            <p>
              I graduated from Bapatla Engineering College with a B.Tech in Cyber Security (2020–2024), but most of my learning happened outside the classroom. I built a personal cyber range designed to simulate both attacker and defender operations, including multi-VM enterprise environments, IDS sensors, SIEM pipelines, phishing simulations, vulnerable web applications, and Active Directory attack labs.
            </p>
            <p>
              I spend most of my time operating across both red-team and blue-team workflows. On the offensive side, I work on web application exploitation, internal network enumeration, privilege escalation, Active Directory attack paths, adversary emulation, and VAPT using tools such as Burp Suite, Metasploit, BloodHound, Nmap, Wireshark, and Kali Linux.
            </p>
            <p>
              On the defensive side, I focus on detection engineering, threat hunting, SOC operations, SIEM tuning, log correlation, IDS analysis, and incident investigation. I am particularly interested in understanding how attackers bypass detections and how defenders can build higher-fidelity alerting systems with lower false positives.
            </p>
            <p>
              What keeps me interested in cybersecurity is not just finding vulnerabilities, but understanding the complete attack lifecycle — how intrusions happen, how persistence is maintained, how telemetry changes during attacks, and how detection pipelines can be engineered to identify real threats before they escalate. My goal is to work in environments where offensive research and defensive engineering intersect, especially in modern SOC, detection engineering, and adversary-focused security teams.
            </p>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="cyber-card group"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Technologies */}
        <div className="cyber-card">
          <h3 className="text-2xl font-semibold mb-6">Key Technologies & Frameworks</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Splunk',
              'Wireshark',
              'Burp Suite',
              'Nessus',
              'Nmap',
              'Metasploit',
              'Kali Linux',
              'Python',
              'MITRE ATT&CK',
              'OWASP Top 10',
              'NIST CSF',
              'Security Automation',
            ].map((tech, index) => (
              <div
                key={index}
                className="px-4 py-3 bg-accent/5 border border-accent/20 rounded-lg hover:bg-accent/10 hover:border-accent/40 transition-all duration-300 text-center font-mono text-sm"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
