import { Mail, Linkedin, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend service
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
    alert('Thank you for your message! I will get back to you soon.');
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'nelapatisujan619@gmail.com',
      href: 'mailto:nelapatisujan619@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-8008871419',
      href: 'tel:+918008871419',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sujan-nelapati',
      href: 'https://www.linkedin.com/in/sujan-nelapati/',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India | IMMEDIATE JOINER',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 matrix-bg opacity-10"></div>

      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <p className="text-accent font-mono text-sm mb-4 tracking-widest">
            &gt; GET IN TOUCH
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Work <span className="gradient-text">Together</span>
          </h2>
          <p className="text-lg text-foreground/80">
            Available for cybersecurity opportunities, consulting, and collaboration. Reach out to discuss
            your security needs or potential projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Availability Banner */}
            <div className="cyber-card border-destructive/50 bg-destructive/10 neon-border-hover">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 rounded-full bg-destructive animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                <span className="font-bold text-destructive uppercase tracking-widest">[AVAILABLE NOW: IMMEDIATE JOINER]</span>
              </div>
              <p className="text-foreground/80 text-sm font-semibold">
                Actively open to SOC Analyst, VAPT Analyst, and Penetration Tester roles. Reach out immediately to schedule an interview.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    className="cyber-card flex items-start gap-4 group"
                  >
                    <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors flex-shrink-0">
                      <Icon className="text-accent" size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground/60 mb-1">{item.label}</p>
                      <p className="font-semibold text-foreground break-all group-hover:text-accent transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <p className="text-sm text-foreground/60 mb-4">Connect on social media</p>
              <div className="flex gap-3">
                {[
                  { name: 'GitHub', url: '#', icon: '🔗' },
                  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sujan-nelapati/', icon: '💼' },
                  { name: 'Twitter', url: '#', icon: '🐦' },
                  { name: 'Email', url: 'mailto:nelapatisujan619@gmail.com', icon: '✉️' },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    className="w-12 h-12 rounded-lg border border-accent/30 flex items-center justify-center hover:bg-accent/10 hover:border-accent transition-all duration-300 neon-border-hover"
                    title={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="cyber-card">
            <h3 className="text-2xl font-bold mb-6">Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground/80 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-background border border-accent/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-background border border-accent/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                  placeholder="your@email.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground/80 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-background border border-accent/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all"
                  placeholder="Subject of your message"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 bg-background border border-accent/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:shadow-lg neon-glow-hover transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
