import { Award, CheckCircle } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
}

const certifications: Certification[] = [
  {
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Forage',
    date: '2024',
    description:
      'Completed comprehensive cybersecurity analyst job simulation covering threat detection, incident response, and security analysis.',
    skills: ['Threat Analysis', 'Incident Response', 'Security Monitoring', 'Risk Assessment'],
  },
  {
    title: 'Certified Phishing Prevention Specialist (CPPS)',
    issuer: 'CPPS',
    date: '2024',
    description:
      'Specialized certification in phishing attack prevention, user awareness training, and email security best practices.',
    skills: ['Phishing Detection', 'User Training', 'Email Security', 'Social Engineering'],
  },
  {
    title: 'Advanced Cybersecurity & Ethical Hacking (120+ Hours)',
    issuer: 'SynthoQuest Pvt. Ltd.',
    date: '2024',
    description:
      'Intensive 120+ hour hands-on program focusing on advanced offensive security techniques, real-world exploitation, and network vulnerability assessment.',
    skills: ['Ethical Hacking', 'Advanced VAPT', 'Exploit Development', 'Network Security'],
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 matrix-bg opacity-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-accent font-mono text-sm mb-4 tracking-widest">
            &gt; CREDENTIALS
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-lg text-foreground/80">
            Industry-recognized certifications demonstrating expertise and commitment to cybersecurity excellence.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="cyber-card group"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Award className="text-accent" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{cert.title}</h3>
                  <p className="text-accent font-semibold text-sm">{cert.issuer}</p>
                </div>
              </div>

              {/* Date */}
              <div className="text-foreground/60 text-sm mb-4">Earned in {cert.date}</div>

              {/* Description */}
              <p className="text-foreground/80 mb-6 leading-relaxed">{cert.description}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs text-accent hover:bg-accent/20 transition-colors"
                  >
                    <CheckCircle size={12} />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 cyber-card text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Continuous Learning</h3>
          <p className="text-foreground/80 mb-6">
            Actively pursuing additional certifications and staying updated with the latest cybersecurity trends,
            tools, and best practices through continuous professional development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['CEH', 'OSCP', 'CompTIA Security+', 'CISSP'].map((cert, idx) => (
              <div
                key={idx}
                className="px-4 py-2 bg-accent/5 border border-accent/20 rounded-lg text-sm font-mono text-foreground/70 hover:border-accent/50 transition-colors"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
