import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Building2, Sparkles } from 'lucide-react';

const experiences = [
    {
        title: "AI Automation Executive",
        company: "NITI AI Pvt Ltd",
        location: "Ahmedabad",
        duration: "11/2025 – Present",
        tag: "Current",
        color: "#00f0ff",
        bullets: [
            "Designed and deployed production-ready AI agents on Pucho.ai (NITI AI's no-code/low-code platform) currently live in real business operations.",
            "Built AI WhatsApp Agents for customer support, pending dues follow-up, license renewal reminders, and feedback collection — all handling real-time conversations autonomously.",
            "Developed AI Calling Agents for automated voice-based follow-ups and customer engagement workflows.",
            "Orchestrated multi-step intelligent flows integrating LLMs, RAG, and 400+ tool integrations for smart decision-making.",
            "Monitored and optimized live agent performance, accuracy, and scalability in production environment."
        ]
    },
    {
        title: "AI Workflow Automation Intern",
        company: "NITI AI Pvt Ltd",
        location: "Ahmedabad",
        duration: "08/2025 – 02/2026",
        tag: "Internship",
        color: "#3b82f6",
        bullets: [
            "Gained hands-on experience building no-code/low-code workflows and AI agents on Pucho.ai platform.",
            "Integrated AI agents using LLMs and RAG for autonomous task execution and contextual data retrieval.",
            "Automated repetitive business processes and contributed to live real-world projects.",
            "Collaborated with team on testing, refining, and enhancing AI-driven workflow functionalities."
        ]
    },
    {
        title: "Data Procedures Specialist",
        company: "EnFuse Solution Pvt Ltd",
        location: "Pune",
        duration: "08/2024 – 10/2024",
        tag: "Internship",
        color: "#a855f7",
        bullets: [
            "Accurately entered and processed data into a custom-built database application.",
            "Ensured data consistency, accuracy, integrity, and compliance.",
            "Generated actionable reports for NABARD stakeholders.",
            "Resolved data-related issues and troubleshooting end-to-end.",
        ]
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-24 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-20"
            >
                <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#00f0ff' }}>✦ My Journey</p>
                <h2 className="text-5xl md:text-6xl font-bold font-display mb-6" style={{ color: 'var(--text-primary)' }}>
                    Professional <span className="text-gradient">Journey</span>
                </h2>
                <p className="max-w-2xl mx-auto text-lg" style={{ color: 'var(--text-secondary)' }}>
                    Transforming ideas into digital reality through code and collaboration.
                </p>
            </motion.div>

            <div className="relative max-w-4xl mx-auto">
                {/* Animated neon timeline line */}
                <motion.div
                    initial={{ scaleY: 0, originY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    className="absolute left-6 md:left-12 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top"
                    style={{
                        background: 'linear-gradient(to bottom, transparent, #00f0ff 20%, #a855f7 80%, transparent)',
                        boxShadow: '0 0 8px rgba(0, 240, 255, 0.4)',
                    }}
                />

                <div className="space-y-14">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="relative pl-12 md:pl-24 group"
                        >
                            {/* Pulsing neon dot */}
                            <div className="absolute left-6 md:left-12 -translate-x-1/2 top-10 w-4 h-4">
                                <div
                                    className="w-full h-full rounded-full border-2 border-white z-10 relative"
                                    style={{ backgroundColor: exp.color, boxShadow: `0 0 12px ${exp.color}` }}
                                />
                                <div
                                    className="absolute inset-0 rounded-full animate-ping"
                                    style={{ backgroundColor: exp.color, opacity: 0.3 }}
                                />
                                <div
                                    className="absolute -inset-2 rounded-full border animate-pulse"
                                    style={{ borderColor: `${exp.color}40` }}
                                />
                            </div>

                            <div
                                className="glass-card p-8 md:p-10 rounded-2xl shimmer-card transition-all group-hover:translate-y-[-2px]"
                                style={{ borderLeft: `3px solid ${exp.color}60` }}
                            >
                                {/* Header */}
                                {exp.roles ? (
                                    <div className="mb-8">
                                        <div className="flex items-center gap-3 mb-6" style={{ color: 'var(--text-secondary)' }}>
                                            <div className="p-2.5 rounded-xl border shrink-0" style={{ backgroundColor: `${exp.color}10`, borderColor: `${exp.color}30` }}>
                                                <Building2 size={22} style={{ color: exp.color }} />
                                            </div>
                                            <div>
                                                <div className="text-xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>{exp.company}</div>
                                                <div className="text-sm opacity-80 mt-1">{exp.location}</div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-7 relative before:absolute before:inset-0 before:ml-[7px] before:h-full before:w-[2px] pl-8 ml-2" style={{ before: { backgroundColor: 'var(--border-color)' } }}>
                                            <div className="absolute left-[9px] top-0 bottom-0 w-[2px] bg-white/10 rounded-full"></div>
                                            {exp.roles.map((role, rIndex) => (
                                                <div key={rIndex} className="relative">
                                                    <div className="absolute -left-[30px] top-[6px] w-3 h-3 rounded-full border-[3px] z-10" style={{ backgroundColor: role.tag === 'Current' ? exp.color : '#a855f7', borderColor: 'var(--bg-color)', boxShadow: `0 0 10px ${role.tag === 'Current' ? exp.color : '#a855f7'}60` }}></div>
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                                                        <div>
                                                            <div className="flex flex-wrap items-center gap-3 mb-1">
                                                                <h3 className="text-xl font-bold font-display leading-tight" style={{ color: 'var(--text-primary)' }}>
                                                                    {role.title}
                                                                </h3>
                                                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border shrink-0" style={{ color: role.tag === 'Current' ? exp.color : '#a855f7', borderColor: role.tag === 'Current' ? `${exp.color}40` : '#a855f740', background: role.tag === 'Current' ? `${exp.color}12` : '#a855f712' }}>
                                                                    {role.tag}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-medium shrink-0 border w-fit" style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-color)', background: 'var(--glass-bg)' }}>
                                                            <Calendar size={13} />
                                                            {role.duration}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-7">
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
                                                    {exp.title}
                                                </h3>
                                                <span
                                                    className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                                                    style={{
                                                        color: exp.color,
                                                        borderColor: `${exp.color}40`,
                                                        background: `${exp.color}12`,
                                                        boxShadow: `0 0 8px ${exp.color}20`
                                                    }}
                                                >
                                                    {exp.tag}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                                                <Building2 size={14} style={{ color: exp.color }} />
                                                <span className="text-sm font-semibold">{exp.company}</span>
                                                <span className="opacity-40">·</span>
                                                <span className="text-xs opacity-60">{exp.location}</span>
                                            </div>
                                        </div>
                                        <div
                                            className="px-4 py-2 rounded-full flex items-center gap-2 text-xs font-medium shrink-0 border"
                                            style={{
                                                color: 'var(--text-secondary)',
                                                borderColor: 'var(--border-color)',
                                                background: 'var(--glass-bg)',
                                            }}
                                        >
                                            <Calendar size={13} />
                                            {exp.duration}
                                        </div>
                                    </div>
                                )}

                                {/* Bullet points */}
                                <ul className="space-y-3">
                                    {exp.bullets.map((bullet, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.15 + i * 0.07 }}
                                            viewport={{ once: true }}
                                            className="flex items-start gap-3 text-sm leading-relaxed"
                                            style={{ color: 'var(--text-secondary)' }}
                                        >
                                            <Sparkles size={12} className="mt-1.5 flex-shrink-0" style={{ color: exp.color }} />
                                            {bullet}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
