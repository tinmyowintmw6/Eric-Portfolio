import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Github,
  Linkedin,
  Send,
  FileText,
  CheckCircle2,
  MailOpen,
} from 'lucide-react';
import { ContactMessage, Subscriber } from '../types';
import { PROFILE, RESUME_URL } from '../data/portfolioData';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [newsEmail, setNewsEmail] = useState('');

  const [sendSuccess, setSendSuccess] = useState(false);
  const [subSuccess, setSubSuccess] = useState(false);
  const [messagesList, setMessagesList] = useState<ContactMessage[]>([]);
  const [subscribersList, setSubscribersList] = useState<Subscriber[]>([]);

  useEffect(() => {
    try {
      const storedMsgs = localStorage.getItem('portfolio_messages');
      if (storedMsgs) setMessagesList(JSON.parse(storedMsgs));
      const storedSubs = localStorage.getItem('portfolio_subscribers');
      if (storedSubs) setSubscribersList(JSON.parse(storedSubs));
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;

    const newMsg: ContactMessage = {
      id: `${Date.now()}`,
      name,
      email,
      subject,
      message,
      date: new Date().toLocaleDateString(),
      read: false,
    };

    const updated = [newMsg, ...messagesList];
    setMessagesList(updated);
    try {
      localStorage.setItem('portfolio_messages', JSON.stringify(updated));
    } catch {
      // Ignore storage write issues
    }

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSendSuccess(true);
    setTimeout(() => setSendSuccess(false), 5000);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;

    const newSub: Subscriber = {
      id: `${Date.now()}`,
      email: newsEmail,
      date: new Date().toLocaleDateString(),
    };

    const updated = [newSub, ...subscribersList];
    setSubscribersList(updated);
    try {
      localStorage.setItem('portfolio_subscribers', JSON.stringify(updated));
    } catch {
      // Ignore storage write issues
    }

    setNewsEmail('');
    setSubSuccess(true);
    setTimeout(() => setSubSuccess(false), 5000);
  };

  const handleDirectEmail = () => {
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject || 'Project or Role Inquiry'
    )}&body=${encodeURIComponent(
      `Hi Eric,\n\nName: ${name || ''}\nReply Email: ${email || ''}\n\n${message || ''}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-20 bg-slate-100/60 dark:bg-[#0e141f] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-semibold text-[#006341] dark:text-[#00b377]">
            Get in Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
            Contact &amp; Availability
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
            Available for Full Stack Web Developer roles, Frontend Engineering projects, Headless CMS / REST API builds, and Technical SEO consulting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121927] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Mail size={18} className="text-[#006341] dark:text-[#00b377] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#006341] dark:hover:text-[#00b377] break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone size={18} className="text-[#006341] dark:text-[#00b377] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Phone (Thailand)</div>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#006341] dark:hover:text-[#00b377] tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle size={18} className="text-[#006341] dark:text-[#00b377] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">WhatsApp &amp; Line</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#006341] dark:hover:text-[#00b377]"
                    >
                      WhatsApp {PROFILE.whatsapp}
                    </a>
                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">
                      Line ID: {PROFILE.lineId}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin size={18} className="text-[#006341] dark:text-[#00b377] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {PROFILE.location}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#006341] dark:hover:border-[#00b377] transition-colors"
                >
                  <Github size={14} />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#006341] dark:hover:border-[#00b377] transition-colors"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#006341] dark:hover:border-[#00b377] transition-colors"
                >
                  <FileText size={14} />
                  Resume PDF
                </a>
              </div>
            </div>

            {/* Newsletter Updates */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121927] p-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Updates &amp; Articles
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                Leave your email for occasional updates on new projects and technical SEO notes.
              </p>
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="flex-grow px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#090d14] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006341]/40"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
              {subSuccess && (
                <p className="mt-3 text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  Subscribed locally for this browser session.
                </p>
              )}
            </div>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121927] p-6 sm:p-8 h-full flex flex-col justify-between">
              <form onSubmit={handleSendMessage} className="space-y-5">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Send a Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#090d14] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006341]/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#090d14] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006341]/40"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Full-stack role / Website project / SEO audit"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#090d14] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006341]/40"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, tech stack, or role details..."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#090d14] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006341]/40 resize-none leading-relaxed"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg bg-[#006341] hover:bg-[#007a50] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send size={15} />
                    Save Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={handleDirectEmail}
                    className="px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <MailOpen size={15} />
                    Send via Email App
                  </button>
                </div>

                {sendSuccess && (
                  <p className="text-sm text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    Saved locally. For immediate delivery, click "Send via Email App" or email {PROFILE.email}.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
