import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, CheckCircle2, MousePointerClick, KeyRound, Lock, Code2 } from 'lucide-react';
import { featured, more, allProjects, liveCount } from '../data/projects';

/* Tech name -> badge colour class (see .badge-* in index.css) */
const BADGE = {
    'React': 'badge-react', 'Next.js': 'badge-next', 'TypeScript': 'badge-ts', 'JavaScript': 'badge-js',
    'HTML': 'badge-html', 'CSS': 'badge-css', 'Vite': 'badge-vite', 'Tailwind': 'badge-tailwind',
    'Prisma': 'badge-prisma', 'PHP': 'badge-php', 'MySQL': 'badge-mysql', 'Node.js': 'badge-node',
    'Gemini AI': 'badge-ai', 'AI': 'badge-ai', 'Supabase': 'badge-supabase', 'PostgreSQL': 'badge-ts',
    'Google Sheets': 'badge-sheets', 'Apps Script': 'badge-sheets', 'Recharts': 'badge-chart',
    'Chart.js': 'badge-chart', 'React Router': 'badge-react',
};

const Tag = ({ label }) => <span className={`neon-badge ${BADGE[label] || 'badge-default'}`}>{label}</span>;

const STATUS = {
    live: { label: 'LIVE', color: '#34d399', bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.4)', pulse: true },
    private: { label: 'PRIVATE APP', color: '#a5b4fc', bg: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.4)', Icon: Lock },
    code: { label: 'SOURCE CODE', color: '#cbd5e1', bg: 'rgba(148,163,184,0.15)', border: 'rgba(148,163,184,0.35)', Icon: Code2 },
};

const StatusPill = ({ status }) => {
    const s = STATUS[status];
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.68rem] font-semibold tracking-wide whitespace-nowrap"
            style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, backdropFilter: 'blur(6px)' }}>
            {s.pulse && (
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
            )}
            {s.Icon && <s.Icon size={11} />}
            {s.label}
        </span>
    );
};

const LinkButtons = ({ project, size = 'md' }) => {
    const pad = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm';
    return (
        <div className="flex flex-wrap items-center gap-3">
            {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 ${pad} rounded-xl font-semibold text-white transition-all hover:scale-105`}
                    style={{ background: `linear-gradient(135deg, ${project.accent}, ${project.accent}aa)`, boxShadow: `0 6px 20px ${project.accent}40` }}>
                    <ExternalLink size={size === 'sm' ? 12 : 15} /> Live Demo
                </a>
            )}
            {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 ${pad} rounded-xl font-semibold border transition-all hover:scale-105`}
                    style={{ borderColor: `${project.accent}55`, color: project.accent, background: `${project.accent}12` }}>
                    <Github size={size === 'sm' ? 13 : 15} /> Code
                </a>
            )}
        </div>
    );
};

/* Screenshot framed as a browser window */
const BrowserFrame = ({ project }) => (
    <div className="relative overflow-hidden rounded-xl border shadow-2xl" style={{ borderColor: 'var(--border-color)', background: '#0b0b14' }}>
        <div className="flex items-center gap-1.5 px-3 py-2 border-b" style={{ borderColor: 'var(--border-color)', background: 'rgba(255,255,255,0.03)' }}>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 flex-1 truncate text-[0.65rem] px-2 py-0.5 rounded-md font-mono"
                style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                {project.live.replace('https://', '')}
            </span>
        </div>
        <div className="relative overflow-hidden aspect-[16/10]">
            <img src={project.image} alt={`${project.title} screenshot`} loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(to top, ${project.accent}35, transparent 60%)` }} />
            <div className="absolute top-3 right-3"><StatusPill status={project.status} /></div>
        </div>
    </div>
);

const FeaturedCard = ({ project, index }) => {
    const flip = index % 2 === 1;
    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="group glass-card rounded-3xl border p-5 md:p-8 grid lg:grid-cols-2 gap-8 items-center"
            style={{ borderColor: `${project.accent}35`, boxShadow: `0 0 60px ${project.accent}10` }}>
            <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}
                className={flip ? 'lg:order-2' : ''}>
                <BrowserFrame project={project} />
            </a>
            <div className="flex flex-col gap-4 min-w-0">
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: project.accent }}>
                    0{index + 1} · Featured
                </span>
                <div>
                    <h3 className="text-3xl md:text-4xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                    <p className="mt-1 font-medium" style={{ color: project.accent }}>{project.tagline}</p>
                </div>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{project.desc}</p>
                <ul className="space-y-2">
                    {project.highlights.map(h => (
                        <li key={h} className="flex gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: project.accent }} /> {h}
                        </li>
                    ))}
                </ul>
                <div className="flex flex-wrap gap-2">{project.tags.map(t => <Tag key={t} label={t} />)}</div>

                {/* How to try it — removes friction for recruiters */}
                {project.demo ? (
                    <div className="flex items-start gap-3 p-3 rounded-xl border text-sm"
                        style={{ borderColor: `${project.accent}40`, background: `${project.accent}0d`, color: 'var(--text-secondary)' }}>
                        <KeyRound size={16} className="shrink-0 mt-0.5" style={{ color: project.accent }} />
                        <span>
                            <b style={{ color: 'var(--text-primary)' }}>Demo login</b> — username{' '}
                            <code className="font-mono" style={{ color: project.accent }}>{project.demo.username}</code>, password{' '}
                            <code className="font-mono" style={{ color: project.accent }}>{project.demo.password}</code>
                        </span>
                    </div>
                ) : project.access && (
                    <div className="flex items-start gap-3 p-3 rounded-xl border text-sm"
                        style={{ borderColor: `${project.accent}40`, background: `${project.accent}0d`, color: 'var(--text-secondary)' }}>
                        <MousePointerClick size={16} className="shrink-0 mt-0.5" style={{ color: project.accent }} />
                        <span>{project.access}</span>
                    </div>
                )}

                <LinkButtons project={project} />
            </div>
        </motion.article>
    );
};

const MoreCard = ({ project, index }) => (
    <motion.article
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ delay: index * 0.06, duration: 0.4 }}
        className="glass-card rounded-2xl border p-5 flex flex-col gap-3 h-full transition-all duration-300 hover:-translate-y-1"
        style={{ borderColor: 'var(--border-color)', borderTop: `2px solid ${project.accent}` }}>
        <div className="flex items-start justify-between gap-3">
            <h4 className="text-lg font-bold font-display" style={{ color: 'var(--text-primary)' }}>{project.title}</h4>
            <StatusPill status={project.status} />
        </div>
        <p className="text-sm leading-relaxed flex-grow" style={{ color: 'var(--text-secondary)' }}>{project.desc}</p>
        <div className="flex flex-wrap gap-2">{project.tags.map(t => <Tag key={t} label={t} />)}</div>
        <LinkButtons project={project} size="sm" />
    </motion.article>
);

const Portfolio = () => {
    const techCount = new Set(allProjects.flatMap(p => p.tags)).size;

    return (
        <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-[600px] max-w-full h-[300px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 relative">
                <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: '#a855f7' }}>✦ My Work</p>
                <h2 className="text-5xl md:text-6xl font-bold font-display mb-6" style={{ color: 'var(--text-primary)' }}>
                    Shipped & <span className="text-gradient">Live</span>
                </h2>
                <p className="max-w-2xl mx-auto text-lg" style={{ color: 'var(--text-secondary)' }}>
                    Real products you can open and try in under a minute — each card tells you exactly how.
                </p>
            </motion.div>

            <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto mb-14">
                {[[allProjects.length, 'Projects'], [liveCount, 'Live apps'], [`${techCount}+`, 'Technologies']].map(([n, l]) => (
                    <div key={l} className="glass-card rounded-2xl border py-4 text-center" style={{ borderColor: 'var(--border-color)' }}>
                        <div className="text-2xl md:text-3xl font-bold font-display text-gradient">{n}</div>
                        <div className="text-xs uppercase tracking-wider mt-1" style={{ color: 'var(--text-secondary)' }}>{l}</div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-10">
                {featured.map((p, i) => <FeaturedCard key={p.id} project={p} index={i} />)}
            </div>

            <div className="mt-20">
                <div className="flex items-center gap-3 mb-8">
                    <Sparkles size={18} style={{ color: '#00f0ff' }} />
                    <h3 className="text-2xl md:text-3xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>More projects</h3>
                    <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, var(--border-color), transparent)' }} />
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {more.map((p, i) => <MoreCard key={p.id} project={p} index={i} />)}
                    <a href="https://github.com/Daminimore9021" target="_blank" rel="noopener noreferrer"
                        className="rounded-2xl border border-dashed p-5 flex flex-col items-center justify-center gap-2 text-center transition-all hover:scale-[1.02]"
                        style={{ borderColor: 'rgba(168,85,247,0.4)', color: '#a855f7', background: 'rgba(168,85,247,0.05)' }}>
                        <Github size={26} />
                        <span className="font-bold">View all on GitHub</span>
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>github.com/Daminimore9021</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
