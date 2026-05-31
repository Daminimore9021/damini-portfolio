import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle, Trash, X, Calendar } from 'lucide-react';

const getOfflineMessages = () => {
    try {
        const data = localStorage.getItem('offline_messages');
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error reading offline messages', e);
        return [];
    }
};

const saveOfflineMessage = (msg) => {
    try {
        const current = getOfflineMessages();
        const updated = [msg, ...current];
        localStorage.setItem('offline_messages', JSON.stringify(updated));
    } catch (e) {
        console.error('Error saving offline message', e);
    }
};

const Contact = () => {
    const [status, setStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    // Admin Mode States
    const [adminClicks, setAdminClicks] = useState(0);
    const [isAdmin, setIsAdmin] = useState(false);
    const [showInbox, setShowInbox] = useState(false);
    const [receivedMessages, setReceivedMessages] = useState([]);

    const handleAdminTrigger = () => {
        const newCount = adminClicks + 1;
        setAdminClicks(newCount);
        if (newCount >= 5) {
            setIsAdmin(true);
            setAdminClicks(0);
            fetchMessages();
            setStatus('admin_active');
            setTimeout(() => setStatus(''), 3000);
        }
    };

    const fetchMessages = async () => {
        const localOffline = getOfflineMessages();
        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        if (!backendUrl) {
            setReceivedMessages(localOffline);
            return;
        }
        try {
            const res = await fetch(`${backendUrl}?action=getMessages`);
            const json = await res.json();
            if (json.success && json.messages) {
                setReceivedMessages([...localOffline, ...json.messages]);
            } else {
                setReceivedMessages(localOffline);
            }
        } catch (err) {
            console.warn('Fetch messages failed, using offline storage:', err);
            setReceivedMessages(localOffline);
        }
    };

    const deleteMessage = async (id) => {
        if (!window.confirm("Delete this message permanently?")) return;
        
        if (id.toString().startsWith('offline-')) {
            try {
                const current = getOfflineMessages();
                const updated = current.filter(m => m.id !== id);
                localStorage.setItem('offline_messages', JSON.stringify(updated));
                setReceivedMessages(prev => prev.filter(m => m.id !== id));
            } catch (e) {
                console.error('Error deleting offline message', e);
            }
            return;
        }

        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        if (backendUrl && id.toString().startsWith('msg-')) {
            try {
                const res = await fetch(backendUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'deleteMessage',
                        id: id
                    })
                });
                const json = await res.json();
                if (json.success) {
                    setReceivedMessages(prev => prev.filter(m => m.id !== id));
                    return;
                }
            } catch (e) {
                console.warn('Google Sheets delete message failed:', e);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        const messageData = {
            ...formData,
            created_at: new Date().toISOString()
        };

        const saveLocalMessage = () => {
            const offlineItem = {
                ...messageData,
                id: 'offline-' + Math.random().toString(36).substr(2, 9),
            };
            saveOfflineMessage(offlineItem);
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            setTimeout(() => setStatus(''), 5000);
            setIsSubmitting(false);
        };

        const backendUrl = import.meta.env.VITE_BACKEND_URL;
        if (!backendUrl) {
            saveLocalMessage();
            return;
        }

        try {
            const res = await fetch(backendUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    action: 'addMessage',
                    ...formData
                })
            });
            const json = await res.json();
            if (json.success) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                setTimeout(() => setStatus(''), 5000);
                setIsSubmitting(false);
            } else {
                console.warn('Backend responded with error, saving locally');
                saveLocalMessage();
            }
        } catch (err) {
            console.warn('Google Sheets insert failed, saving message locally:', err);
            saveLocalMessage();
        }
    };

    return (
        <section id="contact" className="py-24 px-6 max-w-7xl mx-auto relative">
            
            {/* Admin Inbox Overlay */}
            <AnimatePresence>
                {showInbox && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl p-6 md:p-12 overflow-y-auto"
                    >
                        <div className="max-w-4xl mx-auto">
                            <div className="flex justify-between items-center mb-10">
                                <div>
                                    <h2 className="text-3xl font-bold font-display text-white">Admin Inbox</h2>
                                    <p className="text-gray-400 mt-1">{receivedMessages.length} Messages received</p>
                                </div>
                                <button 
                                    onClick={() => setShowInbox(false)}
                                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {receivedMessages.map((msg) => (
                                    <div key={msg.id} className="glass-card p-6 rounded-3xl border border-white/5 relative group">
                                        <button 
                                            onClick={() => deleteMessage(msg.id)}
                                            className="absolute top-6 right-6 p-2 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                                        >
                                            <Trash size={18} />
                                        </button>
                                        <div className="flex flex-wrap gap-4 mb-4 text-xs font-mono uppercase tracking-widest text-[#10b981]">
                                            <span className="flex items-center gap-1.5"><Calendar size={12} /> {new Date(msg.created_at).toLocaleDateString()}</span>
                                            <span className="opacity-40">|</span>
                                            <span>Subject: {msg.subject || 'No Subject'}</span>
                                        </div>
                                        <div className="mb-4">
                                            <h4 className="text-xl font-bold text-white">{msg.name}</h4>
                                            <p className="text-sm text-gray-400">{msg.email} {msg.phone && `• ${msg.phone}`}</p>
                                        </div>
                                        <p className="text-gray-300 leading-relaxed bg-white/5 p-5 rounded-2xl border border-white/5">{msg.message}</p>
                                    </div>
                                ))}
                                {receivedMessages.length === 0 && (
                                    <div className="text-center py-20 text-gray-500 border-2 border-dashed border-white/5 rounded-3xl">
                                        <p>No messages in the inbox yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#10b981' }}>✦ Say Hello</p>
                <h2 
                    className="text-5xl md:text-6xl font-bold font-display mb-6 select-none cursor-default" 
                    style={{ color: 'var(--text-primary)' }}
                    onClick={handleAdminTrigger}
                >
                    Get in <span className="text-gradient">Touch</span>
                </h2>
                <p className="max-w-2xl mx-auto text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-8"
                >
                    <h3 className="text-2xl font-bold mb-2 font-display" style={{ color: 'var(--text-primary)' }}>Contact Information</h3>
                    <div className="glass-card rounded-[2rem] p-10 border space-y-10 flex-grow relative overflow-hidden">
                        
                        {/* Inbox Toggle (Only appears after secret trigger) */}
                        {isAdmin && (
                            <button 
                                onClick={() => { fetchMessages(); setShowInbox(true); }}
                                className="absolute top-6 right-6 px-4 py-2 bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] rounded-full text-xs font-bold hover:bg-[#10b981]/20 transition-all animate-pulse"
                            >
                                Open Inbox 📥
                            </button>
                        )}

                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-2xl transition-all" style={{ background: 'rgba(0, 240, 255, 0.08)', border: '1px solid rgba(0, 240, 255, 0.2)', color: '#00f0ff' }}>
                                <Mail size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Email</p>
                                <a href="mailto:patildamini9021@gmail.com" className="text-sm hover:text-cyan-400 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                                    patildamini9021@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-2xl transition-all" style={{ background: 'rgba(168, 85, 247, 0.08)', border: '1px solid rgba(168, 85, 247, 0.2)', color: '#a855f7' }}>
                                <Phone size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Phone</p>
                                <a href="tel:+919021652937" className="text-sm hover:text-purple-400 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                                    +91 9021652937
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-2xl transition-all" style={{ background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.2)', color: '#3b82f6' }}>
                                <MapPin size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Location</p>
                                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Pune, Maharashtra, India</p>
                            </div>
                        </div>

                        <div className="pt-8 border-t" style={{ borderColor: 'var(--border-color)' }}>
                            <p className="text-sm font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Connect on WhatsApp</p>
                            <a
                                href="https://wa.me/919021652937"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-3 py-4 bg-[#25D366] hover:bg-[#22c35e] text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-500/20 active:scale-[0.98]"
                            >
                                <MessageSquare size={20} />
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Send a Message */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-8"
                >
                    <h3 className="text-2xl font-bold mb-2 font-display" style={{ color: 'var(--text-primary)' }}>Send a Message</h3>
                    <form onSubmit={handleSubmit} className="glass-card rounded-[2rem] p-10 border space-y-6 relative overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold ml-2 tracking-wide" style={{ color: 'var(--text-secondary)' }}>Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Your name"
                                    className="w-full bg-white/5 border rounded-2xl px-6 py-4 neon-input"
                                    style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold ml-2 tracking-wide" style={{ color: 'var(--text-secondary)' }}>Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="your@email.com"
                                    className="w-full bg-white/5 border rounded-2xl px-6 py-4 neon-input"
                                    style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold ml-2 tracking-wide" style={{ color: 'var(--text-secondary)' }}>Mobile Number</label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="Your number"
                                className="w-full bg-white/5 border rounded-2xl px-6 py-4 neon-input"
                                style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold ml-2 tracking-wide" style={{ color: 'var(--text-secondary)' }}>Subject</label>
                            <input
                                type="text"
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                placeholder="Project inquiry"
                                className="w-full bg-white/5 border rounded-2xl px-6 py-4 neon-input"
                                style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold ml-2 tracking-wide" style={{ color: 'var(--text-secondary)' }}>Message</label>
                            <textarea
                                required
                                rows="5"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="Tell me about your project..."
                                className="w-full bg-white/5 border rounded-2xl px-6 py-4 neon-input resize-none"
                                style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}
                            ></textarea>
                        </div>

                        <button
                            disabled={isSubmitting}
                            className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
                            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)' }}
                            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 35px rgba(168, 85, 247, 0.55)'}
                            onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(168, 85, 247, 0.3)'}
                        >
                            {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={16} />
                        </button>

                        <AnimatePresence>
                            {(status === 'success' || status === 'admin_active') && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 bg-background/95 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-20"
                                >
                                    {status === 'success' ? (
                                        <>
                                            <CheckCircle size={60} className="text-emerald-400" />
                                            <h4 className="text-2xl font-bold">Message Sent!</h4>
                                            <p className="text-gray-400">I'll get back to you personally very soon.</p>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-16 h-16 rounded-full bg-emerald-400/20 flex items-center justify-center border border-emerald-400/40">
                                                <X size={32} className="text-emerald-400" />
                                            </div>
                                            <h4 className="text-2xl font-bold">Admin Mode</h4>
                                            <p className="text-gray-400 text-sm">Secret inbox enabled in Contact Info.</p>
                                        </>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
