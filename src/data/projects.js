/*
 * Single source of truth for the Projects section (and the hero stats).
 *
 * featured: the 3 strongest, fully working live apps — shown as large cards.
 * more:     smaller / private / older projects — shown as compact cards.
 *
 * status: 'live'    → public, works without help
 *         'private' → live but locked (PIN/login), so no Live Demo button
 *         'code'    → source only
 *
 * demo: { username, password } shows a "Demo login" box on the card.
 * access: one line telling a recruiter how to try it in under a minute.
 */

export const featured = [
    {
        id: 'maru-safar',
        title: 'Maru Safar',
        tagline: 'AI-powered travel concierge',
        image: '/images/projects/maru-safar.jpg',
        desc: 'Travel platform where users browse curated packages or describe a dream trip in plain language and get an AI-generated custom itinerary — with a personal workspace for bookings, visas and packing checklists.',
        highlights: [
            'Natural-language trip search + AI itinerary planner',
            'User workspace: bookings, visa checks, packing lists',
            'Auth flow, promo codes and fully responsive UI',
        ],
        tags: ['Next.js', 'React', 'AI', 'Tailwind'],
        status: 'live',
        live: 'https://maru-safar.vercel.app',
        github: null,
        access: 'Opens instantly — browse packages without signing in.',
        accent: '#10b981',
    },
    {
        id: 'habit-quest',
        title: 'HabitQuest',
        tagline: 'Gamified habit tracker with an AI coach',
        image: '/images/projects/habit-quest.jpg',
        desc: 'Productivity app that turns habits into an RPG — daily planning, routines, streaks and XP — with a Gemini-powered assistant that coaches you on what to do next.',
        highlights: [
            'Full-stack: Next.js API routes + Prisma + PostgreSQL',
            'Secure auth with hashed passwords and email reset',
            'Gemini AI assistant and progress analytics charts',
        ],
        tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Gemini AI'],
        status: 'live',
        live: 'https://habit-tracker-cyan-two-45.vercel.app',
        github: 'https://github.com/Daminimore9021/Habit-Tracker',
        access: 'Create a free account in a few seconds to explore.',
        demo: null,
        accent: '#a855f7',
    },
    {
        id: 'expensetrack',
        title: 'ExpenseTrack',
        tagline: 'Expense tracker that syncs with Google Sheets',
        image: '/images/projects/expensetrack.jpg',
        desc: 'Mobile-friendly expense tracker that syncs in real time with your own Google Sheet through an Apps Script bridge — no Google Cloud credentials needed. Dashboards, budgets and category analytics.',
        highlights: [
            'Real-time two-way sync with Google Sheets via Apps Script',
            '3-step connection wizard with column mapping',
            'Budgets, trends and category charts (Recharts)',
        ],
        tags: ['React', 'Vite', 'Apps Script', 'Recharts'],
        status: 'live',
        live: 'https://expense-tracker-damini.vercel.app',
        github: null,
        access: 'Click “Try Demo Mode First” — full dashboard, no sign-up.',
        accent: '#14b8a6',
    },
];

export const more = [
    {
        id: 'apna-school',
        title: 'Apna School',
        desc: 'School management portal with separate admin, teacher and student panels — marks, marksheets, attendance and a wellness module.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        status: 'live',
        live: 'https://apna-school-management-system.vercel.app',
        github: null,
        accent: '#ef4444',
    },
    {
        id: 'family-finance',
        title: 'Family Finance',
        desc: 'Household income & transfers tracker using Google Sheets as the database. PIN login with scrypt hashing and signed HTTP-only cookies; Excel/CSV export.',
        tags: ['Next.js', 'TypeScript', 'Google Sheets'],
        status: 'private',
        live: null,
        github: 'https://github.com/Daminimore9021/family-finance',
        accent: '#6366f1',
    },
    {
        id: 'finsense',
        title: 'My FinSense',
        desc: 'Personal expense & budget manager with category analytics and charts; data persists locally.',
        tags: ['React', 'Vite', 'Chart.js'],
        status: 'live',
        live: 'https://personal-expense-tracker-amber-three.vercel.app',
        github: 'https://github.com/Daminimore9021/personal-expense-tracker',
        accent: '#f59e0b',
    },
    {
        id: 'nation-hub',
        title: 'Nation Hub',
        desc: 'Explore 250 countries — search, region filter, detail pages with clickable borders, dark mode.',
        tags: ['React', 'React Router'],
        status: 'live',
        live: 'https://nation-hub-neon.vercel.app',
        github: 'https://github.com/Daminimore9021/Countries-Project',
        accent: '#3b82f6',
    },
    {
        id: 'car-pooling',
        title: 'Car Pooling Platform',
        desc: 'Ride sharing & car rental system — drivers publish rides, passengers book seats, admin manages vehicles and bookings.',
        tags: ['PHP', 'MySQL', 'JavaScript'],
        status: 'code',
        live: null,
        github: 'https://github.com/Daminimore9021/Car-Pooling',
        accent: '#22c55e',
    },
];

export const allProjects = [...featured, ...more];
export const liveCount = allProjects.filter(p => p.status === 'live').length;
