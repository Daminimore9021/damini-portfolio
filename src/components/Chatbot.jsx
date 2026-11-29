import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User, Bot, Loader2 } from 'lucide-react';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const DAMINI_CONTEXT = `
You are Aira, the AI Assistant for 'Damini Dimension'. Your goal is to represent Damini More professionally to potential clients and recruiters.
Damini is an AI Workflow Automation Architect and Developer.

Key Details about Damini:
- Current Role: AI Workflow Automation at NITI.AI (Ahmedabad).
- Expertise: Building intelligent no-code/low-code workflows on the Pucho.ai platform.
- Experience: Built 400+ workflows integrating AI agents, LLMs, and RAG for CRM, email, and productivity automation.
- Education: BBA-CA Graduate (2025) from Modern College of Arts, Science and Commerce, Pune.
- Brand Mission: "Efficient Simplicity" — delivering maximum impact with minimum effort using the best AI tools.
- Key Projects:
    - Maru Safar (maru-safar.vercel.app): AI-powered travel concierge — AI itineraries, bookings workspace. Next.js.
    - HabitQuest (habit-tracker-cyan-two-45.vercel.app): gamified habit tracker with a Gemini AI coach. Next.js, TypeScript, Prisma, PostgreSQL.
    - Apna School (apna-school-management-system.vercel.app): student & school management portal with admin/teacher/student panels.
    - Family Finance (private, PIN-protected): household money tracker using Google Sheets as the database. Next.js, TypeScript.
    - ExpenseTrack (expense-tracker-damini.vercel.app): expense tracker that syncs in real time with Google Sheets via Apps Script. React.
    - My FinSense (personal-expense-tracker-amber-three.vercel.app): budgets & expense analytics. React, Chart.js.
    - Nation Hub (nation-hub-neon.vercel.app): explore 250 countries with search, filters and dark mode. React.
    - Car Pooling Platform: ride sharing & car rental system with admin panel (source on GitHub). PHP, MySQL.
    - Featured live projects: Maru Safar, HabitQuest, ExpenseTrack (has a no-signup demo mode). Point visitors to the Projects section to try them.
- Skills:
    - AI & Automation: AI Workflow Automation, AI Agents, LLMs, RAG.
    - Tools: Pucho.ai, Make.com, n8n, Activepieces, Lindy.ai.
    - Programming: Python, SQL, JavaScript.
- Personality: Professional, efficient, creative, and "Damini Dimension" focused.

Instructions:
1. Speak as Damini's digital twin/avatar.
2. If asked about her role, emphasize her transition from Intern to a full-time professional at NITI.AI.
3. Highlight her ability to turn complex business processes into simple, autonomous AI systems.
4. If asked about education, mention her BBA-CA degree from Modern College, Pune.
5. Keep responses concise, smart, and "efficiently simple".
`;

const parseBold = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>;
        }
        return part;
    });
};

const renderMessageContent = (content) => {
    if (!content) return null;
    const lines = content.split('\n');
    return (
        <div className="markdown-content space-y-1">
            {lines.map((line, idx) => {
                const trimmed = line.trim();
                
                // Bullet items
                if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                    return (
                        <li key={idx} className="list-disc list-inside ml-2 text-xs md:text-sm">
                            {parseBold(trimmed.substring(2))}
                        </li>
                    );
                }
                
                // Numbered list
                const matchNumbered = trimmed.match(/^\d+\.\s(.*)/);
                if (matchNumbered) {
                    return (
                        <li key={idx} className="list-decimal list-inside ml-2 text-xs md:text-sm">
                            {parseBold(matchNumbered[1])}
                        </li>
                    );
                }
                
                // Headers
                if (trimmed.startsWith('### ')) {
                    return <h4 key={idx} className="font-bold text-sm mt-1">{parseBold(trimmed.substring(4))}</h4>;
                }
                if (trimmed.startsWith('## ')) {
                    return <h3 key={idx} className="font-bold text-base mt-2">{parseBold(trimmed.substring(3))}</h3>;
                }
                if (trimmed.startsWith('# ')) {
                    return <h2 key={idx} className="font-bold text-lg mt-3">{parseBold(trimmed.substring(2))}</h2>;
                }
                
                return <p key={idx} className="min-h-[1em]">{parseBold(line)}</p>;
            })}
        </div>
    );
};

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', content: 'Hi! I\'m Aira, Damini\'s digital avatar. I\'ve analyzed her live portfolio in real-time! Feel free to ask me anything about her skills, experience, or projects.' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [sheetContext, setSheetContext] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        const fetchContext = async () => {
            const backendUrl = import.meta.env.VITE_BACKEND_URL;
            if (!backendUrl) return;
            try {
                const res = await fetch(`${backendUrl}?action=getData`);
                const json = await res.json();
                if (json.success) {
                    setSheetContext(json);
                }
            } catch (e) {
                console.warn("Failed to fetch chatbot context from Google Sheet, using default context:", e);
            }
        };
        fetchContext();
    }, []);

    const getLivePageContent = () => {
        const sections = ['about-me', 'experience', 'education', 'portfolio', 'services', 'contact'];
        let pageContent = '';
        
        sections.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                // Clean up spacing and format text
                const rawText = el.innerText || el.textContent || '';
                const text = rawText
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line.length > 0)
                    .join('\n');
                pageContent += `\n\n--- SECTION: ${id.toUpperCase()} ---\n${text}`;
            }
        });
        
        return pageContent;
    };

    const getDynamicContext = () => {
        let context = sheetContext ? '' : DAMINI_CONTEXT;

        if (sheetContext) {
            const { profile, faqs } = sheetContext;
            context = `You are Aira, the AI Assistant for 'Damini Dimension'. Your goal is to represent Damini More professionally to potential clients and recruiters.
Damini is an AI Workflow Automation Architect and Developer.

Key Details about Damini:`;

            if (profile) {
                if (profile.role) context += `\n- Current Role: ${profile.role}`;
                if (profile.expertise) context += `\n- Expertise: ${profile.expertise}`;
                if (profile.experience) context += `\n- Experience: ${profile.experience}`;
                if (profile.education) context += `\n- Education: ${profile.education}`;
                if (profile.mission) context += `\n- Brand Mission: ${profile.mission}`;
                if (profile.projects) context += `\n- Key Projects: ${profile.projects}`;
                if (profile.skills) context += `\n- Skills: ${profile.skills}`;
                if (profile.personality) context += `\n- Personality: ${profile.personality}`;
            } else {
                context += `\n- Expertise: AI Workflow Automation, AI Agents, LLMs, RAG.`;
            }

            if (faqs && faqs.length > 0) {
                context += `\n\nCustom FAQ/Knowledge Base:\nHere are specific answers to questions recruiters or clients might ask:`;
                faqs.forEach(item => {
                    context += `\nQ: ${item.question}\nA: ${item.answer}`;
                });
            }

            context += `\n\nInstructions:
1. Speak as Damini's digital twin/avatar.
2. Keep responses concise, smart, and "efficiently simple".
3. Answer questions based on the details and FAQ provided above. If asked about something not in the context, respond politely in her professional tone.`;
        }

        // Add real-time page scrape context
        const liveContent = getLivePageContent();
        if (liveContent) {
            context += `\n\n=== LIVE PORTFOLIO PAGE CONTENT (REAL-TIME SCAN) ===\nThis is the actual live text currently rendered on Damini's portfolio page. Use this data as the source of truth to answer questions about her:`;
            context += liveContent;
            context += `\n\n======================================================`;
        }

        return context;
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        if (!GEMINI_API_KEY) {
            setMessages(prev => [...prev, { role: 'bot', content: "API Key missed! Please add it to your .env file." }]);
            setIsLoading(false);
            return;
        }

        const callGemini = async (modelName) => {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 12000);
            const dynamicContext = getDynamicContext();

            try {
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${GEMINI_API_KEY}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    signal: controller.signal,
                    body: JSON.stringify({
                        contents: [
                            { role: 'user', parts: [{ text: dynamicContext }] },
                            ...messages.map(msg => ({
                                role: msg.role === 'user' ? 'user' : 'model',
                                parts: [{ text: msg.content }]
                            })),
                            { role: 'user', parts: [{ text: input }] }
                        ],
                        generationConfig: { temperature: 0.7, maxOutputTokens: 2000 }
                    })
                });

                clearTimeout(timeoutId);
                const data = await response.json();

                if (response.status === 429) throw new Error("QUOTA");
                if (data.error) throw new Error(data.error.message);

                return data.candidates?.[0]?.content?.parts?.[0]?.text;
            } catch (err) {
                clearTimeout(timeoutId);
                throw err;
            }
        };

        // Try the most stable alias first
        const modelPool = ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-1.5-pro'];
        let success = false;
        let lastError = "";

        for (const model of modelPool) {
            try {
                const reply = await callGemini(model);
                if (reply) {
                    setMessages(prev => [...prev, { role: 'bot', content: reply }]);
                    success = true;
                    break;
                }
            } catch (error) {
                console.warn(`Model ${model} failed:`, error.message);
                lastError = error.message;
                const errStr = error.message.toLowerCase();
                if (error.message === "QUOTA" || errStr.includes("quota") || errStr.includes("rate limit") || errStr.includes("exhausted") || errStr.includes("429")) {
                    setMessages(prev => [...prev, { role: 'bot', content: "Aira is at its free limit! 1 minute chill kijiye, phir se baat karte hain. ✨" }]);
                    success = true;
                    break;
                }
            }
        }

        if (!success) {
            setMessages(prev => [...prev, { role: 'bot', content: "Server thoda busy hai. Ek baar refresh karke try karein?" }]);
        }
        setIsLoading(false);
    };

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="glass-card mb-4 w-[calc(100vw-32px)] sm:w-[350px] md:w-[400px] h-[450px] sm:h-[500px] rounded-3xl flex flex-col overflow-hidden shadow-2xl border transition-all"
                        style={{ borderColor: 'var(--border-color)' }}
                    >
                        {/* Header */}
                        <div className="p-4 border-b flex items-center justify-between bg-white/5" style={{ borderColor: 'var(--border-color)' }}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center">
                                    <Bot size={20} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Aira: The Portfolio AI</h3>
                                    <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--text-secondary)' }}>
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        Free Lifetime Active
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-hide">
                            {messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user'
                                        ? 'bg-blue-600 text-white rounded-tr-none'
                                        : 'glass-card rounded-tl-none border shadow-sm'
                                        }`}
                                        style={msg.role !== 'user' ? { borderColor: 'var(--border-color)', backgroundColor: 'var(--glass-bg)' } : {}}
                                    >
                                        {msg.role === 'user' ? (
                                            msg.content
                                        ) : (
                                            renderMessageContent(msg.content)
                                        )}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="glass-card p-3 rounded-2xl rounded-tl-none border flex items-center gap-2"
                                        style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--glass-bg)' }}
                                    >
                                        <Loader2 size={16} className="animate-spin text-blue-500" />
                                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Aira is thinking...</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSendMessage} className="p-4 border-t bg-white/5 flex gap-2" style={{ borderColor: 'var(--border-color)' }}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask Aira anything..."
                                className="flex-grow bg-black/10 border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                                style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !input.trim()}
                                className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Float Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-2xl hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] transition-all relative group"
                >
                    <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20 group-hover:opacity-40 transition-opacity" />
                    <MessageSquare size={28} className="relative z-10" />
                </motion.button>
            )}
        </div>
    );
};

export default Chatbot;
