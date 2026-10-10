import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'validation'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    if (!formData.name.trim() || formData.message.trim().length < 10) { setStatus('validation'); return; }
    setSending(true); setStatus('idle');
    try {
      const [{ collection, addDoc, serverTimestamp }, { db }] = await Promise.all([import('firebase/firestore'), import('../config/firebase')]);
      await addDoc(collection(db, 'contacts'), { name: formData.name.trim(), email: formData.email.trim(), message: formData.message.trim(), timestamp: serverTimestamp() });
      setFormData({ name: '', email: '', message: '' }); setStatus('success');
    } catch { setStatus('error'); }
    finally { setSending(false); }
  };
  return <section id="contact" className="contact-section">
    <div className="shell contact-layout">
      <div className="contact-copy"><p className="eyebrow"><span>04 /</span> LET’S CONNECT</p><h2>Good things start<br />with a conversation<span>.</span></h2><p>Have a problem worth solving, a research idea, or an opportunity to build something useful? I’d love to hear it.</p><a className="contact-email" href={'mailto:' + profile.email}>{profile.email}<ArrowUpRight size={22} /></a><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub<ArrowUpRight size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn<ArrowUpRight size={13} /></a><a href={'mailto:' + profile.email}><Mail size={16} />Email<ArrowUpRight size={13} /></a></div></div>
      <form onSubmit={handleSubmit} className="contact-form">
        <h3>Leave a note</h3><p>Tell me a little about what you have in mind.</p>
        <div className="form-row"><label htmlFor="name">Your name<input id="name" name="name" autoComplete="name" required maxLength={100} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Alex Chen" /></label><label htmlFor="email">Email address<input id="email" name="email" autoComplete="email" type="email" required maxLength={254} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="alex@example.com" /></label></div>
        <label htmlFor="message">Your message<textarea id="message" name="message" required minLength={10} maxLength={5000} rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} placeholder="I’m working on…" /></label>
        <button className="button button-light" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}<ArrowRight size={17} /></button>
        <div className="form-status" role="status" aria-live="polite">{status === 'validation' && <p className="error-message">Please enter your name and a message with at least 10 characters of text.</p>}{status === 'success' && <p className="success-message">Thanks for the note. Your message has been sent.</p>}{status === 'error' && <p className="error-message">Your message couldn’t be sent. Please try again or <a href={'mailto:' + profile.email}>email me directly</a>.</p>}</div>
      </form>
    </div>
  </section>;
}
