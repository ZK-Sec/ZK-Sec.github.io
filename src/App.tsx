import { useState, useEffect, useRef, FormEvent } from 'react';
import { Lock, Server, Globe, Users, FileCheck, Zap, Trophy, Target } from 'lucide-react';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollAnimation } from './components/ScrollAnimation';
import { Hero } from './components/Hero';
import { ZeroLogo } from './components/ZeroLogo';
import toast, { Toaster } from 'react-hot-toast';
import { CONTACT_RECIPIENT, ContactErrors, ContactSendError, sendContactMessage, validateContactForm } from './lib/contact';

const SPLASH_DURATION_MS = 1200;

function App() {
  const [isLoading, setIsLoading] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [formData, setFormData] = useState({
    company: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const submittingRef = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // The page renders underneath the splash screen, so it only hides content briefly.
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Hidden field that people never see; bots that fill every input are rejected.
    if (honeypotRef.current?.value) {
      toast.error('The message could not be sent. Please try again.');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      await sendContactMessage(formData);
      toast.success("Message sent successfully! We'll be in touch soon.");
      setFormData({ company: '', email: '', message: '' });
    } catch (error) {
      toast.error(error instanceof ContactSendError ? error.message : 'Failed to send message. Please try again.', {
        duration: 8000,
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      {isLoading && <LoadingScreen />}
      <Toaster position="top-right" />
      {/* Navigation */}
      <div className="fixed w-full z-50 px-3 sm:px-4 top-6 animate-fade-in">
        <nav aria-label="Main" className="max-w-7xl mx-auto bg-gray-900/70 backdrop-blur-md rounded-3xl border-2 border-gray-800/30 shadow-xl shadow-black/10">
          <div className="px-3 sm:px-8 lg:px-10">
            <div className="flex h-16 items-center justify-between">
              <a href="#" className="flex items-center min-w-0" aria-label="Zero Knowledge Security, back to top">
                <ZeroLogo className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-primary" />
                <span className="ml-2 text-[13px] sm:text-xl truncate company-name bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
                  Zero Knowledge Security
                </span>
              </a>
              <button
                onClick={scrollToContact}
                className="lg:hidden ml-3 shrink-0 bg-gradient-to-r from-primary to-primary-hover text-gray-900 px-3 sm:px-4 py-2 min-h-[44px] rounded-full font-semibold text-sm"
              >
                Contact
              </button>
              <div className="hidden lg:flex items-center space-x-8">
                <a 
                  href="#about" 
                  className="text-gray-300 hover:bg-gradient-to-r hover:from-primary hover:to-primary-hover hover:bg-clip-text hover:text-transparent transition-all hover:scale-105"
                >
                  About
                </a>
                <a 
                  href="#services" 
                  className="text-gray-300 hover:bg-gradient-to-r hover:from-primary hover:to-primary-hover hover:bg-clip-text hover:text-transparent transition-all hover:scale-105"
                >
                  Services
                </a>
                <a 
                  href="#contact" 
                  className="text-gray-300 hover:bg-gradient-to-r hover:from-primary hover:to-primary-hover hover:bg-clip-text hover:text-transparent transition-all hover:scale-105"
                >
                  Contact
                </a>
                <button 
                  onClick={scrollToContact}
                  className="bg-gradient-to-r from-primary to-primary-hover text-gray-900 px-6 py-2 rounded-full hover:scale-105 transition-all font-semibold"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <main>
      <Hero />

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="absolute inset-0 bg-gray-900">
          <div className="absolute inset-0 bg-[linear-gradient(#cc73f8_2px,transparent_2px),linear-gradient(to_right,#cc73f8_2px,transparent_2px)] bg-[size:48px_48px] [opacity:0.03] animate-grid"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-transparent to-gray-900"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <ScrollAnimation className="text-center mb-16">
            <div className="relative inline-block">
              <div className="absolute -inset-4 bg-[#cc73f8] rounded-3xl blur-[100px] opacity-20 animate-pulse"></div>
              <h2 className="relative text-4xl font-bold text-white mb-6 bg-gradient-to-r from-[#cc73f8] to-[#b85de4] bg-clip-text text-transparent">
                About Zero Knowledge Security
              </h2>
            </div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We help organizations understand and reduce their security risk through practical, expert-led guidance.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <ScrollAnimation>
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-800/60 p-8 transition-all hover:scale-105">
                  <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                  <p className="text-gray-300 leading-relaxed">
                    We are dedicated to democratizing access to world-class cybersecurity expertise, ensuring businesses of all sizes can operate securely in an ever-evolving digital landscape.
                  </p>
                </div>
              </div>
            </ScrollAnimation>
            <ScrollAnimation>
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-800/60 p-8 transition-all hover:scale-105">
                  <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
                  <p className="text-gray-300 leading-relaxed">
                    To be the go-to cybersecurity partner for enterprises, empowering organizations with cutting-edge security solutions that are proactive, scalable, and innovative.
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <ZeroLogo className="h-8 w-8 text-primary" />,
                title: "Expert Team",
                description: "Experienced security professionals"
              },
              {
                icon: <Users className="h-8 w-8 text-primary" />,
                title: "Client Focus",
                description: "Tailored solutions for your needs"
              },
              {
                icon: <Trophy className="h-8 w-8 text-primary" />,
                title: "Excellence",
                description: "Committed to the highest standards"
              },
              {
                icon: <Target className="h-8 w-8 text-primary" />,
                title: "Innovation",
                description: "Modern approaches to evolving threats"
              }
            ].map((value, index) => (
              <ScrollAnimation key={index}>
                <div className="relative group">
                  <div className="absolute -inset-3 bg-primary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative p-6 rounded-xl border border-gray-800/60 hover:border-primary/30 transition-all hover:scale-105 bg-gray-900/80 backdrop-blur-sm text-center">
                    <div className="mb-4 p-3 rounded-lg bg-primary/10 w-fit mx-auto group-hover:scale-110 transition-transform">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-20 relative">
        <div className="absolute inset-0 bg-gray-900">
          <div className="absolute inset-0 bg-[linear-gradient(#cc73f8_1.5px,transparent_1.5px),linear-gradient(to_right,#cc73f8_1.5px,transparent_1.5px)] bg-[size:44px_44px] [opacity:0.03] animate-grid"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-gray-900"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <ScrollAnimation>
            <h2 className="text-3xl font-bold text-center mb-16 text-white">Our Strategic Services</h2>
          </ScrollAnimation>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Lock className="h-8 w-8 text-primary" />,
                title: "Security Assessment",
                description: "Comprehensive evaluation of your security posture with actionable insights."
              },
              {
                icon: <Server className="h-8 w-8 text-primary" />,
                title: "Infrastructure Security",
                description: "Protect your critical infrastructure with advanced security measures."
              },
              {
                icon: <Globe className="h-8 w-8 text-primary" />,
                title: "Cloud Security",
                description: "Secure cloud solutions for modern enterprise environments."
              },
              {
                icon: <Users className="h-8 w-8 text-primary" />,
                title: "Security Training",
                description: "Employee security awareness and technical training programs."
              },
              {
                icon: <FileCheck className="h-8 w-8 text-primary" />,
                title: "Compliance & Audit",
                description: "Meet regulatory requirements with our compliance expertise."
              },
              {
                icon: <Zap className="h-8 w-8 text-primary" />,
                title: "Incident Response",
                description: "Guidance to contain, investigate, and recover from security incidents."
              }
            ].map((service, index) => (
              <ScrollAnimation key={index}>
                <div className="group relative">
                  <div className="absolute -inset-3 bg-primary/20 rounded-2xl blur-2xl group-hover:bg-primary/30 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
                  <div className="relative p-6 rounded-xl border border-gray-800/60 hover:border-primary/30 transition-all hover:scale-105 bg-gray-900/80 backdrop-blur-sm">
                    <div className="mb-4 p-3 rounded-lg bg-primary/10 w-fit group-hover:bg-primary/20 transition-all group-hover:scale-110">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{service.title}</h3>
                    <p className="text-gray-400">{service.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: "Tailored", label: "Engagements scoped to your environment" },
              { value: "Actionable", label: "Clear, prioritized recommendations" },
              { value: "Confidential", label: "Your information handled with discretion" }
            ].map((stat, index) => (
              <ScrollAnimation key={index}>
                <div>
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-primary">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollAnimation className="text-center mb-12">
            <div className="relative inline-block">
              <div className="absolute -inset-4 bg-[#cc73f8] rounded-3xl blur-[100px] opacity-20 animate-pulse"></div>
              <h2 className="relative text-3xl font-bold mb-4 bg-gradient-to-r from-[#cc73f8] to-[#b85de4] bg-clip-text text-transparent">
                Ready to Secure Your Business?
              </h2>
            </div>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Contact us today for a free security assessment and discover how we can protect your organization.
            </p>
          </ScrollAnimation>
          <ScrollAnimation className="max-w-xl mx-auto">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="hidden" aria-hidden="true">
                <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="transform transition-all hover:scale-[1.01]">
                <input
                  type="text"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  aria-label="Name or company"
                  aria-invalid={!!errors.company}
                  aria-describedby={errors.company ? 'company-error' : undefined}
                  name="company"
                  autoComplete="organization"
                  maxLength={200}
                  required
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800 border text-white placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all ${
                    errors.company ? 'border-red-500' : 'border-gray-700'
                  }`}
                />
                {errors.company && <p id="company-error" role="alert" className="mt-2 text-sm text-red-400">{errors.company}</p>}
              </div>
              <div className="transform transition-all hover:scale-[1.01]">
                <input
                  type="email"
                  placeholder="Business Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  aria-label="Email address"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800 border text-white placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all ${
                    errors.email ? 'border-red-500' : 'border-gray-700'
                  }`}
                />
                {errors.email && <p id="email-error" role="alert" className="mt-2 text-sm text-red-400">{errors.email}</p>}
              </div>
              <div className="transform transition-all hover:scale-[1.01]">
                <textarea
                  placeholder="How can we help?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  aria-label="Message"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  name="message"
                  maxLength={5000}
                  required
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800 border text-white placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all ${
                    errors.message ? 'border-red-500' : 'border-gray-700'
                  }`}
                ></textarea>
                {errors.message && <p id="message-error" role="alert" className="mt-2 text-sm text-red-400">{errors.message}</p>}
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className={`w-full bg-primary text-gray-900 px-8 py-3 rounded-lg transition-all font-semibold ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:bg-primary-hover hover:scale-105'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Get in Touch'}
              </button>
            </form>
          </ScrollAnimation>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <ZeroLogo className="h-6 w-6 text-primary" />
                <span className="ml-2 company-name text-white">Zero Knowledge Security</span>
              </div>
              <p className="text-gray-400 text-sm">
                Cybersecurity consulting for modern organizations.
              </p>
            </div>
            <div>
              <h2 className="font-semibold mb-4 text-white">Services</h2>
              <ul className="space-y-1 text-gray-400">
                <li><a href="#services" className="inline-block py-1 hover:text-primary transition-colors">Security Assessment</a></li>
                <li><a href="#services" className="inline-block py-1 hover:text-primary transition-colors">Infrastructure Security</a></li>
                <li><a href="#services" className="inline-block py-1 hover:text-primary transition-colors">Cloud Security</a></li>
                <li><a href="#services" className="inline-block py-1 hover:text-primary transition-colors">Compliance & Audit</a></li>
              </ul>
            </div>
            <div>
              <h2 className="font-semibold mb-4 text-white">Contact</h2>
              <ul className="space-y-1 text-gray-400">
                <li><a href="#contact" className="inline-block py-1 hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href={`mailto:${CONTACT_RECIPIENT}`} className="inline-block py-1 hover:text-primary transition-colors">{CONTACT_RECIPIENT}</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Zero Knowledge Security. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;