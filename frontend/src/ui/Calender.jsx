import React, { useState } from 'react';

export default function Calendar() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Session Booking & Calendar</title>
            {/* Fonts */}
            <link
                href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
                rel="stylesheet"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                rel="stylesheet"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                rel="stylesheet"
            />
            <style
                dangerouslySetInnerHTML={{
                    __html:
                        "\n        /* Custom Scrollbar for dark theme */\n            ::-webkit-scrollbar {\n                width: 8px;\n            height: 8px;\n        }\n            ::-webkit-scrollbar-track {\n                background: #0A0D11; \n        }\n            ::-webkit-scrollbar-thumb {\n                background: #1C232E;\n            border-radius: 4px;\n        }\n            ::-webkit-scrollbar-thumb:hover {\n                background: #00ff80; \n        }\n\n            /* Pulsing Animation */\n            @keyframes pulse-glow {\n                0 % { box- shadow: 0 0 0 0 rgba(0, 255, 128, 0.4); transform: scale(1); }\n            50% {box - shadow: 0 0 0 15px rgba(0, 255, 128, 0); transform: scale(1.02); }\n            100% {box - shadow: 0 0 0 0 rgba(0, 255, 128, 0); transform: scale(1); }\n        }\n\n            .animate-pulse-glow {\n                animation: pulse-glow 2s infinite;\n        }\n\n            /* Glassmorphism utility */\n            .glass-panel {\n                background: rgba(18, 23, 30, 0.6);\n            backdrop-filter: blur(12px);\n            -webkit-backdrop-filter: blur(12px);\n            border: 1px solid rgba(255, 255, 255, 0.08);\n        }\n\n            .glass-modal {\n                background: rgba(10, 13, 17, 0.85);\n            backdrop-filter: blur(16px);\n            -webkit-backdrop-filter: blur(16px);\n            border: 1px solid rgba(0, 255, 128, 0.2);\n        }\n\n            /* Custom glow for dots */\n            .glow-dot {\n                box - shadow: 0 0 8px #00ff80;\n        }\n        "
                }}
            />
            <div className="bg-background-light dark:bg-background-dark font-display text-white overflow-hidden h-screen flex">
                {/* Navigation Sidebar */}
                <nav className="w-20 lg:w-24 border-r border-white/5 flex flex-col items-center py-8 gap-8 bg-surface-dark z-20 shrink-0">
                    {/* Logo Area */}
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 text-primary">
                        <span className="material-symbols-outlined text-3xl">bolt</span>
                    </div>
                    {/* Nav Items */}
                    <div className="flex flex-col gap-6 w-full px-2">
                        <a
                            className="group flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white/5 transition-all text-white/50 hover:text-white"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
                                home
                            </span>
                            <span className="text-[10px] font-medium tracking-wide">
                                Home
                            </span>
                        </a>
                        <a
                            className="group flex flex-col items-center gap-1 p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary shadow-[0_0_15px_rgba(0,255,128,0.15)]"
                            href="#"
                        >
                            <span
                                className="material-symbols-outlined text-2xl"
                                data-weight="fill"
                            >
                                calendar_month
                            </span>
                            <span className="text-[10px] font-bold tracking-wide">Plan</span>
                        </a>
                        <a
                            className="group flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white/5 transition-all text-white/50 hover:text-white"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
                                trophy
                            </span>
                            <span className="text-[10px] font-medium tracking-wide">
                                Rank
                            </span>
                        </a>
                        <a
                            className="group flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white/5 transition-all text-white/50 hover:text-white"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
                                group
                            </span>
                            <span className="text-[10px] font-medium tracking-wide">
                                Social
                            </span>
                        </a>
                    </div>
                    <div className="mt-auto flex flex-col gap-4 w-full px-2">
                        <a
                            className="group flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white/5 transition-all text-white/50 hover:text-white"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform">
                                settings
                            </span>
                        </a>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px] mx-auto">
                            <img
                                alt="User avatar with futuristic glasses"
                                className="w-full h-full rounded-full bg-black object-cover"
                                data-alt="User profile avatar"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQM0a4RJ5WWao8NqheArjsZOMeqvbflEHXYlzlIa0iSLoCRFGhJF7Db5aZZMhT7agAkFrdkuDU629qFzhcBro_i6eDgsvVtrFUcWo3oBZ1FADy5DkFQy15G7BAfbzKO5NKxSAKUDHrHDUJA--INI2BrhpybQ565lYfGv2E5PM06ZGZegvvL1shhWYB5din81pSQb6-nVPYTSIL7ncIUwlHsMGeizcJdY0A9YY1lOZi1LiXjr6I5daJsFZz7XmvDbYtZj9HixUTw1g"
                            />
                        </div>
                    </div>
                </nav>
                {/* Main Content Area */}
                <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
                    {/* Calendar Section */}
                    <div className="flex-1 flex flex-col h-full relative z-10">
                        {/* Header */}
                        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-background-dark/80 backdrop-blur-sm sticky top-0 z-30">
                            <div className="flex items-center gap-6">
                                <div>
                                    <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                                        October 2023
                                        <span className="text-sm font-normal text-white/40 bg-white/5 px-2 py-1 rounded border border-white/5">
                                            Week 42
                                        </span>
                                    </h1>
                                </div>
                                <div className="flex items-center gap-1 bg-surface-lighter rounded-lg p-1 border border-white/5">
                                    <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/5 text-white/60 hover:text-white transition-colors">
                                        <span className="material-symbols-outlined text-lg">
                                            chevron_left
                                        </span>
                                    </button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/5 text-white/60 hover:text-white transition-colors">
                                        <span className="material-symbols-outlined text-lg">
                                            chevron_right
                                        </span>
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex bg-surface-lighter rounded-lg p-1 border border-white/5">
                                    <button className="px-4 py-1.5 rounded text-sm font-medium text-white/50 hover:text-white transition-colors">
                                        Day
                                    </button>
                                    <button className="px-4 py-1.5 rounded bg-primary text-background-dark text-sm font-bold shadow-neon">
                                        Week
                                    </button>
                                    <button className="px-4 py-1.5 rounded text-sm font-medium text-white/50 hover:text-white transition-colors">
                                        Month
                                    </button>
                                </div>
                                <button className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-primary/50 transition-all">
                                    <span className="material-symbols-outlined">
                                        filter_list
                                    </span>
                                </button>
                            </div>
                        </header>
                        {/* Calendar Grid */}
                        <div className="flex-1 overflow-y-auto relative custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                            {/* Grid Background Lines */}
                            <div
                                className="absolute inset-0 pointer-events-none opacity-5"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
                                    backgroundSize: "100% 80px, 14.28% 100%"
                                }}
                            ></div>
                            <div className="flex min-w-[800px]">
                                {/* Time Column */}
                                <div className="w-20 shrink-0 border-r border-white/5 bg-background-dark/50 backdrop-blur-sm sticky left-0 z-20 flex flex-col pt-12">
                                    {/* Time Labels */}
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        08:00
                                    </div>
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        09:00
                                    </div>
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        10:00
                                    </div>
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        11:00
                                    </div>
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        12:00
                                    </div>
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        13:00
                                    </div>
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        14:00
                                    </div>
                                    <div className="h-20 border-b border-white/5 flex items-start justify-end pr-3 pt-2 text-xs text-white/40 font-mono">
                                        15:00
                                    </div>
                                </div>
                                {/* Days Columns */}
                                <div className="flex-1 grid grid-cols-7 divide-x divide-white/5">
                                    {/* Headers */}
                                    <div className="contents sticky top-0 z-20 font-mono text-sm uppercase tracking-wider">
                                        {/* Loop for headers handled by grid layout but visual placement needs row 1 */}
                                    </div>
                                    {/* Day 1: Mon */}
                                    <div className="flex flex-col relative group hover:bg-white/[0.02] transition-colors">
                                        <div className="h-12 border-b border-white/10 sticky top-0 bg-background-dark/95 backdrop-blur z-20 flex flex-col items-center justify-center">
                                            <span className="text-xs text-white/40">Mon</span>
                                            <span className="text-base font-bold text-white">
                                                23
                                            </span>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button className="w-full h-full rounded-lg hover:bg-primary/5 border border-transparent hover:border-primary/30 group/slot flex items-center justify-center transition-all opacity-0 hover:opacity-100">
                                                <span className="w-2 h-2 rounded-full bg-primary shadow-neon"></span>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            {/* Scheduled Item */}
                                            <div className="w-full h-full rounded-lg bg-surface-lighter border-l-4 border-primary p-2 flex flex-col justify-center cursor-pointer hover:translate-y-[-2px] transition-transform shadow-lg">
                                                <p className="text-xs font-bold text-white truncate">
                                                    Deep Work
                                                </p>
                                                <div className="flex items-center gap-1 mt-1">
                                                    <div className="w-4 h-4 rounded-full bg-gray-600 overflow-hidden">
                                                        <img
                                                            alt="Partner Avatar"
                                                            className="w-full h-full object-cover"
                                                            data-alt="Small avatar of Alex"
                                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjZhgcZh4BXCNxL3-f0abUKpPmF6o7OQs4YaVgpiZ3-qDwPTGJn5AZOPuXX4uOtdcCoZzLJv1icLcpq9OLXBaalO43Xce6PJrdFAJcNrjGjak5ndGUTwCi8rbVYFNImWKV7dYd2z0aj2K807cEHIJb8Vt9-MmYMxsYzJY6Uk9hEvqSenAEDN0Hsg9ZUMILBeNXhQX309gEhWSjyficPTIehrDYVvgTH-vNjhmlAyKRZKCNq5YlKhFh8BOc2oujw98oQI_4V-N9p4g"
                                                        />
                                                    </div>
                                                    <span className="text-[10px] text-white/60">
                                                        w/ Alex
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button className="w-full h-full rounded-lg flex items-center justify-center group/slot transition-all">
                                                <span className="w-2 h-2 rounded-full bg-primary/40 group-hover/slot:bg-primary group-hover/slot:shadow-neon transition-all duration-300"></span>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                    </div>
                                    {/* Day 2: Tue */}
                                    <div className="flex flex-col relative group hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                                        <div className="h-12 border-b border-white/10 sticky top-0 bg-background-dark/95 backdrop-blur z-20 flex flex-col items-center justify-center border-b-primary/50">
                                            <span className="text-xs text-primary">Tue</span>
                                            <span className="text-base font-bold text-primary w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                                24
                                            </span>
                                        </div>
                                        {/* Current Time Indicator */}
                                        <div className="absolute top-[260px] left-0 right-0 border-t-2 border-secondary z-10 pointer-events-none flex items-center">
                                            <div className="w-2 h-2 rounded-full bg-secondary -ml-1 shadow-[0_0_10px_#00BFFF]"></div>
                                            <div className="h-[1px] w-full bg-secondary shadow-[0_0_10px_#00BFFF]"></div>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button
                                                className="w-full h-full rounded-lg flex items-center justify-center group/slot transition-all cursor-pointer"
                                                onClick={() => setIsModalOpen(true)}
                                            >
                                                <div className="flex flex-col items-center gap-1">
                                                    <span className="w-3 h-3 rounded-full bg-primary shadow-neon animate-pulse"></span>
                                                    <span className="text-[10px] text-primary/80 font-medium opacity-0 group-hover/slot:opacity-100 transition-opacity">
                                                        Book
                                                    </span>
                                                </div>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button className="w-full h-full rounded-lg flex items-center justify-center group/slot transition-all">
                                                <span className="w-2 h-2 rounded-full bg-primary/40 group-hover/slot:bg-primary group-hover/slot:shadow-neon transition-all duration-300"></span>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <div className="w-full h-full rounded-lg bg-surface-lighter border-l-4 border-secondary p-2 flex flex-col justify-center cursor-pointer hover:translate-y-[-2px] transition-transform opacity-60">
                                                <p className="text-xs font-bold text-white truncate">
                                                    Review
                                                </p>
                                                <span className="text-[10px] text-white/60">
                                                    Solo
                                                </span>
                                            </div>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                    </div>
                                    {/* Day 3: Wed */}
                                    <div className="flex flex-col relative group hover:bg-white/[0.02] transition-colors">
                                        <div className="h-12 border-b border-white/10 sticky top-0 bg-background-dark/95 backdrop-blur z-20 flex flex-col items-center justify-center">
                                            <span className="text-xs text-white/40">Wed</span>
                                            <span className="text-base font-bold text-white">
                                                25
                                            </span>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button className="w-full h-full rounded-lg flex items-center justify-center group/slot transition-all">
                                                <span className="w-2 h-2 rounded-full bg-primary/40 group-hover/slot:bg-primary group-hover/slot:shadow-neon transition-all duration-300"></span>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button className="w-full h-full rounded-lg flex items-center justify-center group/slot transition-all">
                                                <span className="w-2 h-2 rounded-full bg-primary/40 group-hover/slot:bg-primary group-hover/slot:shadow-neon transition-all duration-300"></span>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                    </div>
                                    {/* Day 4: Thu */}
                                    <div className="flex flex-col relative group hover:bg-white/[0.02] transition-colors">
                                        <div className="h-12 border-b border-white/10 sticky top-0 bg-background-dark/95 backdrop-blur z-20 flex flex-col items-center justify-center">
                                            <span className="text-xs text-white/40">Thu</span>
                                            <span className="text-base font-bold text-white">
                                                26
                                            </span>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button className="w-full h-full rounded-lg flex items-center justify-center group/slot transition-all">
                                                <span className="w-2 h-2 rounded-full bg-primary/40 group-hover/slot:bg-primary group-hover/slot:shadow-neon transition-all duration-300"></span>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <div className="w-full h-full rounded-lg bg-surface-lighter border-l-4 border-primary p-2 flex flex-col justify-center cursor-pointer hover:translate-y-[-2px] transition-transform shadow-lg">
                                                <p className="text-xs font-bold text-white truncate">
                                                    Project X
                                                </p>
                                                <div className="flex items-center gap-1 mt-1">
                                                    <div className="w-4 h-4 rounded-full bg-gray-600 overflow-hidden">
                                                        <img
                                                            alt="Partner Avatar"
                                                            className="w-full h-full object-cover"
                                                            data-alt="Small avatar of Sarah"
                                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgIDV3KxJe98V_l-J5lhynufCB9G6FSa9NPJllsUwi3V22YwS0Uh0WjXsxAer4VYhGMM8VJZXvop5kPvjxDOso-Ks12mWfY5mUXvwUj4CwMlzM8OXEcfxBMZlZmJLQUX1P0grjWk3cFoc7B_WS7SSdT0u647WYYntkY76hdQblQLfe7pk8Y9RAKATMplMIQCjglL-cvgHQ2hafuW8tlY6qbEaSRMB1SMkzXUpPHiy8d43woHaOMhpin-l2_go8MUvrNMRsMNzsrCc"
                                                        />
                                                    </div>
                                                    <span className="text-[10px] text-white/60">
                                                        w/ Sarah
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                    </div>
                                    {/* Fri, Sat, Sun (Simplified) */}
                                    <div className="flex flex-col relative group hover:bg-white/[0.02] transition-colors">
                                        <div className="h-12 border-b border-white/10 sticky top-0 bg-background-dark/95 backdrop-blur z-20 flex flex-col items-center justify-center">
                                            <span className="text-xs text-white/40">Fri</span>
                                            <span className="text-base font-bold text-white">
                                                27
                                            </span>
                                        </div>
                                        {/* Rows */}
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1">
                                            <button className="w-full h-full rounded-lg flex items-center justify-center group/slot transition-all">
                                                <span className="w-2 h-2 rounded-full bg-primary/40 group-hover/slot:bg-primary group-hover/slot:shadow-neon transition-all duration-300"></span>
                                            </button>
                                        </div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                    </div>
                                    <div className="flex flex-col relative group hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                                        <div className="h-12 border-b border-white/10 sticky top-0 bg-background-dark/95 backdrop-blur z-20 flex flex-col items-center justify-center">
                                            <span className="text-xs text-white/40">Sat</span>
                                            <span className="text-base font-bold text-white/60">
                                                28
                                            </span>
                                        </div>
                                        {/* Rows */}
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                    </div>
                                    <div className="flex flex-col relative group hover:bg-white/[0.02] transition-colors bg-white/[0.01]">
                                        <div className="h-12 border-b border-white/10 sticky top-0 bg-background-dark/95 backdrop-blur z-20 flex flex-col items-center justify-center">
                                            <span className="text-xs text-white/40">Sun</span>
                                            <span className="text-base font-bold text-white/60">
                                                29
                                            </span>
                                        </div>
                                        {/* Rows */}
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                        <div className="h-20 border-b border-dashed border-white/5 relative p-1"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Right Sidebar: Instant Match */}
                    <aside className="w-80 border-l border-white/5 bg-surface-dark flex flex-col relative z-20 shadow-2xl">
                        {/* Header Status */}
                        <div className="p-6 border-b border-white/5">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold tracking-tight text-white">
                                    Instant Match
                                </h2>
                                <div className="w-2 h-2 rounded-full bg-primary shadow-neon"></div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-full w-fit mb-6 border border-primary/20">
                                <span className="material-symbols-outlined text-sm">wifi</span>
                                75 Users Online
                            </div>
                            <div className="text-center">
                                <p className="text-sm text-white/60 mb-3">
                                    Need accountability now?
                                </p>
                                <button className="w-full relative group overflow-hidden rounded-xl bg-primary text-background-dark font-black text-lg py-4 uppercase tracking-widest shadow-neon-strong animate-pulse-glow transition-all hover:scale-[1.02]">
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined">bolt</span>
                                        Find Buddy
                                    </span>
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                </button>
                                <p className="text-[10px] text-white/30 mt-3 font-mono">
                                    AVG WAIT TIME: 30s
                                </p>
                            </div>
                        </div>
                        {/* Recent Matches / Leaderboard Snippet */}
                        <div className="flex-1 overflow-y-auto p-6">
                            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
                                Recent Allies
                            </h3>
                            <div className="flex flex-col gap-3">
                                {/* User Card 1 */}
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-lighter border border-white/5 hover:border-primary/30 transition-colors cursor-pointer group">
                                    <div className="w-10 h-10 rounded-full bg-gray-700 relative overflow-hidden">
                                        <img
                                            alt="Jasmine's Avatar"
                                            className="w-full h-full object-cover"
                                            data-alt="User avatar Jasmine"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2LS1O2I01qJCtd73EyR-vey-klwZfy-pPn_nLYHluvrzZgpm8wqhN7GMSec2FPx82OoAsA0cEmd6XXw7YvqRstT5pnFI52MYVX3Wl_FEFFYRxvbTZHnQyeU1zjwkxseggsaJCUAae9ouvoU1yijdET37sudh-pTvPA6iMKwpPnfRrblNt6kg9NM6hndDKy-HSAWmQ-BMy_cXf8WQ450vL3lSR1i-eLEoD5kcjU0KfTEFEbTlK6YxBfTodkGGatdPNExhpcHxqNCk"
                                        />
                                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-surface-lighter rounded-full"></div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">
                                            Jasmine K.
                                        </h4>
                                        <p className="text-[10px] text-white/50">
                                            Coding • 2h ago
                                        </p>
                                    </div>
                                    <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-black transition-all">
                                        <span className="material-symbols-outlined text-sm">
                                            add
                                        </span>
                                    </button>
                                </div>
                                {/* User Card 2 */}
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-lighter border border-white/5 hover:border-primary/30 transition-colors cursor-pointer group">
                                    <div className="w-10 h-10 rounded-full bg-gray-700 relative overflow-hidden">
                                        <img
                                            alt="Robert's Avatar"
                                            className="w-full h-full object-cover"
                                            data-alt="User avatar Robert"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAH29FCH16Gqmy6c_DgQCZnNXKDv_v1wCWgk5BfDeaDM2WEokON690ZJl26f8Xa1D5jAJ3NuCfA0yvZaHNGtiTW3mK4FoUknOX4Op8MMBRIwcNYVpZThwkzkdSg70IFDxjJilVb_6NCv_0TE0BPi1-JHJudIkJ92OjpjLvmPb-7r0Z5vnP0HD3b_6nFLHg6CgFYSu2cZ1VnQAS9j-EbA15-wAi9fZqwTycvzm3aVe540mEBEUMOYAe79qLkz94YossinX9VCPuptzI"
                                        />
                                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-gray-500 border-2 border-surface-lighter rounded-full"></div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">
                                            Robert L.
                                        </h4>
                                        <p className="text-[10px] text-white/50">
                                            Writing • 5h ago
                                        </p>
                                    </div>
                                    <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-black transition-all">
                                        <span className="material-symbols-outlined text-sm">
                                            add
                                        </span>
                                    </button>
                                </div>
                                {/* User Card 3 */}
                                <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-lighter border border-white/5 hover:border-primary/30 transition-colors cursor-pointer group">
                                    <div className="w-10 h-10 rounded-full bg-gray-700 relative overflow-hidden">
                                        <img
                                            alt="Leo's Avatar"
                                            className="w-full h-full object-cover"
                                            data-alt="User avatar Leo"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8WZFv25j-VjZbCnBzvAEaPLdL2atSGFy1a7EuxImi5nCNW5Mr9KaTwRR3sH4GePjCIqk0ArgTnY1oNZ6gCH7Sl8e8O6erL7EpLMPApIC54Dqwu305tIq9RVV28lwk_Ya06EuCmxvN-eGCvJdDNQ4vpHzz7u16DhYosOygan2ai4CP9QNmF7L2xlDb-hxt2crR4-NSbUUegR31L_htOv8baGWH4ptt6pwnwyTBHCnk9fCrZX9RKm0bLOHWyhxqVMU6vTq6-zqVXqk"
                                        />
                                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-gray-500 border-2 border-surface-lighter rounded-full"></div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">
                                            Leo D.
                                        </h4>
                                        <p className="text-[10px] text-white/50">
                                            Design • 1d ago
                                        </p>
                                    </div>
                                    <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-black transition-all">
                                        <span className="material-symbols-outlined text-sm">
                                            add
                                        </span>
                                    </button>
                                </div>
                            </div>
                            {/* Gamification Teaser */}
                            <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 relative overflow-hidden">
                                <div className="absolute -top-4 -right-4 text-primary/10 rotate-12">
                                    <span className="material-symbols-outlined text-9xl">
                                        emoji_events
                                    </span>
                                </div>
                                <p className="text-[10px] font-bold text-primary uppercase mb-1">
                                    Weekly Challenge
                                </p>
                                <h4 className="text-sm font-bold text-white mb-2">
                                    Complete 3 Sessions
                                </h4>
                                <div className="w-full h-1.5 bg-white/10 rounded-full mb-2 overflow-hidden">
                                    <div className="h-full w-2/3 bg-primary shadow-neon"></div>
                                </div>
                                <p className="text-[10px] text-white/50 text-right">
                                    2/3 Done
                                </p>
                            </div>
                        </div>
                        {/* Bottom Panel Actions */}
                        <div className="p-4 border-t border-white/5 bg-surface-lighter/50 backdrop-blur-sm">
                            <button className="w-full py-2 rounded-lg border border-white/10 text-xs font-medium text-white/60 hover:text-white hover:border-white/30 transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-sm">
                                    tune
                                </span>
                                Match Preferences
                            </button>
                        </div>
                    </aside>
                    {/* Booking Modal (Initially Hidden) */}
                    {isModalOpen && (
                        <div
                            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]"
                            id="booking-modal"
                        >
                            <div className="glass-modal w-full max-w-md rounded-2xl p-6 shadow-2xl relative transform transition-all scale-100">
                                {/* Close Button */}
                                <button
                                    className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                                {/* Modal Content */}
                                <div className="flex flex-col gap-6">
                                    <div>
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-4">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                                            NEW SESSION
                                        </div>
                                        <h2 className="text-2xl font-bold text-white mb-1">
                                            Book Focus Time
                                        </h2>
                                        <p className="text-white/50 text-sm">
                                            Secure your spot for deep work.
                                        </p>
                                    </div>
                                    <div className="space-y-4">
                                        {/* Date/Time Display */}
                                        <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div className="w-12 h-12 rounded-lg bg-surface-lighter flex flex-col items-center justify-center border border-white/5">
                                                <span className="text-[10px] text-white/40 uppercase">
                                                    Tue
                                                </span>
                                                <span className="text-lg font-bold text-white">
                                                    24
                                                </span>
                                            </div>
                                            <div>
                                                <div className="text-white font-medium">
                                                    10:00 AM - 11:00 AM
                                                </div>
                                                <div className="text-xs text-white/40">
                                                    1 Hour Session
                                                </div>
                                            </div>
                                        </div>
                                        {/* Task Input */}
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-bold text-white/60 uppercase tracking-wider ml-1">
                                                Session Goal
                                            </label>
                                            <div className="relative">
                                                <span className="material-symbols-outlined absolute left-3 top-3 text-white/30">
                                                    edit_note
                                                </span>
                                                <input
                                                    className="w-full bg-surface-lighter border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                                                    placeholder="What will you work on?"
                                                    type="text"
                                                />
                                            </div>
                                        </div>
                                        {/* Match Type Toggle */}
                                        <div className="flex gap-2 p-1 bg-surface-lighter rounded-xl border border-white/5">
                                            <button className="flex-1 py-2 rounded-lg bg-white/5 text-white text-xs font-bold border border-white/10 shadow-sm">
                                                Random Match
                                            </button>
                                            <button className="flex-1 py-2 rounded-lg text-white/40 text-xs font-medium hover:text-white transition-colors">
                                                Solo Mode
                                            </button>
                                        </div>
                                    </div>
                                    {/* Actions */}
                                    <div className="flex gap-3 mt-2">
                                        <button
                                            className="flex-1 py-3.5 rounded-xl border border-white/10 text-white/60 font-bold text-sm hover:bg-white/5 hover:text-white transition-all"
                                            onClick={() => setIsModalOpen(false)}
                                        >
                                            Cancel
                                        </button>
                                        <button className="flex-[2] py-3.5 rounded-xl bg-primary text-background-dark font-bold text-sm shadow-neon hover:shadow-neon-strong transition-all transform hover:-translate-y-0.5">
                                            Confirm Booking
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}