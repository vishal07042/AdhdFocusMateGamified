import React from 'react';

export default function AchievementPageGallery() {
    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Orbit - Achievement Gallery</title>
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
                        "\n        /* Custom scrollbar for webkit */\n        ::-webkit-scrollbar {\n            width: 8px;\n        }\n        ::-webkit-scrollbar-track {\n            background: #121216; \n        }\n        ::-webkit-scrollbar-thumb {\n            background: #2e6b6b; \n            border-radius: 4px;\n        }\n        ::-webkit-scrollbar-thumb:hover {\n            background: #00e5e6; \n        }\n        \n        .masonry-grid {\n            column-count: 1;\n            column-gap: 1.5rem;\n        }\n        @media (min-width: 768px) {\n            .masonry-grid {\n                column-count: 2;\n            }\n        }\n        @media (min-width: 1280px) {\n            .masonry-grid {\n                column-count: 3;\n            }\n        }\n        \n        .break-inside-avoid {\n            break-inside: avoid;\n        }\n\n        /* Glassmorphism utilities */\n        .glass-panel {\n            background: rgba(36, 38, 42, 0.4);\n            backdrop-filter: blur(12px);\n            -webkit-backdrop-filter: blur(12px);\n            border: 1px solid rgba(255, 255, 255, 0.05);\n        }\n        \n        /* Prediction pulse */\n        @keyframes subtle-pulse {\n            0%, 100% { opacity: 0.6; }\n            50% { opacity: 1; }\n        }\n        .animate-pulse-slow {\n            animation: subtle-pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n        }\n    "
                }}
            />
            <div className="flex h-screen w-full overflow-hidden bg-[#0f1414]">
                {/* Sidebar / Stats Rail */}
                <aside className="w-80 flex-shrink-0 flex flex-col border-r border-[#204b4b]/30 bg-[#0f1414] relative z-20 hidden lg:flex">
                    {/* Brand */}
                    <div className="h-16 flex items-center px-6 border-b border-[#204b4b]/30">
                        <div className="flex items-center gap-3 text-white">
                            <div className="size-6 text-primary">
                                <span className="material-symbols-outlined text-3xl">token</span>
                            </div>
                            <h2 className="text-xl font-bold tracking-tight">Orbit</h2>
                        </div>
                    </div>
                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
                        {/* User Profile & Level */}
                        <div className="flex flex-col items-center text-center gap-4">
                            <div className="relative group cursor-pointer">
                                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-transparent opacity-75 blur-sm group-hover:opacity-100 transition duration-500" />
                                <div
                                    className="relative bg-center bg-no-repeat bg-cover rounded-full size-24 border-2 border-primary/50"
                                    data-alt="User avatar showing a futuristic astronaut helmet"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCp49G-2U0ncTP9YJlroVGEbKnCIXncjvleaF1_DcfdQ8MlcaX1SQ9jAUrs2kcb0Y1M-4PHd0tq_akL9CXBT1CqG0j_quk02gnGETD_CDJ9jbnxoTbN_NDBLrX9TXd8fpgj83HXubChW40Mgosmfc8Rj2IW2CY-LItb4MiHhUYyg_qtOD0ZVQU0ZyMGFH0MZXLtvtdno8mnYEtgdDJXh3dp5iE3lY1Y77ttje20Dllhh4YxJJHgMlcqUjoiZN-bKYuza_8XI4aWlQg")'
                                    }}
                                ></div>
                                <div className="absolute bottom-0 right-0 bg-background-dark border border-primary/30 rounded-full p-1.5 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary text-sm">
                                        edit
                                    </span>
                                </div>
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white">Cosmic Level 12</h1>
                                <p className="text-gray-400 text-sm">Explorer Class</p>
                            </div>
                        </div>
                        {/* Radial Progress (CSS Only) */}
                        <div className="flex flex-col items-center gap-3">
                            <div
                                className="relative size-36 rounded-full flex items-center justify-center"
                                style={{ background: "conic-gradient(#00e5e6 78%, #204b4b 0)" }}
                            >
                                {/* Inner Circle for ring effect */}
                                <div className="absolute inset-2 bg-[#0f1414] rounded-full flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold text-white">78%</span>
                                    <span className="text-[10px] uppercase tracking-widest text-primary/80">
                                        Orbit
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* Navigation */}
                        <nav className="flex flex-col gap-2">
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                                href="#"
                            >
                                <span className="material-symbols-outlined">dashboard</span>
                                <span className="text-sm font-medium">Dashboard</span>
                            </a>
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(0,229,230,0.1)]"
                                href="#"
                            >
                                <span className="material-symbols-outlined">military_tech</span>
                                <span className="text-sm font-medium">Gallery</span>
                            </a>
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                                href="#"
                            >
                                <span className="material-symbols-outlined">bar_chart</span>
                                <span className="text-sm font-medium">Stats</span>
                            </a>
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                                href="#"
                            >
                                <span className="material-symbols-outlined">settings</span>
                                <span className="text-sm font-medium">Settings</span>
                            </a>
                        </nav>
                        {/* Next Unlock Prediction */}
                        <div className="glass-panel p-4 rounded-xl border-l-2 border-l-primary relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-symbols-outlined text-4xl">lock_open</span>
                            </div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                                Next Unlock
                            </p>
                            <h3 className="text-white font-bold text-sm mb-2">Deep Focus Master</h3>
                            <div className="w-full bg-[#204b4b] rounded-full h-1.5 mb-1">
                                <div className="bg-primary h-1.5 rounded-full w-[83%] shadow-[0_0_10px_rgba(0,229,230,0.5)]" />
                            </div>
                            <p className="text-xs text-primary text-right">25/30 mins</p>
                        </div>
                    </div>
                </aside>
                {/* Main Content Area */}
                <main className="flex-1 flex flex-col relative overflow-hidden bg-background-dark">
                    {/* Ambient Background Glow */}
                    <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#7c3aed]/5 blur-[100px] pointer-events-none" />
                    {/* Header */}
                    <header className="h-16 flex items-center justify-between px-6 lg:px-10 border-b border-[#204b4b]/30 bg-background-dark/80 backdrop-blur-md z-10 sticky top-0">
                        {/* Breadcrumbs */}
                        <div className="flex items-center gap-2">
                            <span className="lg:hidden text-primary mr-2 material-symbols-outlined">
                                menu
                            </span>
                            <a
                                className="text-[#8dcece] hover:text-white text-sm transition-colors"
                                href="#"
                            >
                                Home
                            </a>
                            <span className="text-[#8dcece]/50 text-sm">/</span>
                            <span className="text-white text-sm font-medium">
                                Achievement Gallery
                            </span>
                        </div>
                        {/* Header Actions */}
                        <div className="flex items-center gap-6">
                            {/* Total Score Counter */}
                            <div className="hidden md:flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#1a1a20] border border-[#2e6b6b]">
                                <span className="text-[#8dcece] text-xs uppercase tracking-wider">
                                    Total Score
                                </span>
                                <span className="text-white font-bold font-mono">1,250</span>
                            </div>
                            <div className="flex gap-2">
                                <button className="size-9 flex items-center justify-center rounded-lg bg-[#204b4b]/50 text-white hover:bg-primary hover:text-background-dark transition-all">
                                    <span className="material-symbols-outlined text-xl">search</span>
                                </button>
                                <button className="size-9 flex items-center justify-center rounded-lg bg-[#204b4b]/50 text-white hover:bg-primary hover:text-background-dark transition-all relative">
                                    <span className="absolute top-2 right-2 size-2 bg-primary rounded-full animate-pulse" />
                                    <span className="material-symbols-outlined text-xl">
                                        notifications
                                    </span>
                                </button>
                            </div>
                        </div>
                    </header>
                    {/* Gallery Content */}
                    <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative z-0">
                        {/* Filters & Stats Mobile */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-1">Stellar Badges</h1>
                                <p className="text-[#8dcece] text-sm">
                                    Collect badges by maintaining focus streaks and completing orbits.
                                </p>
                            </div>
                            {/* Filter Tabs */}
                            <div className="flex p-1 bg-[#1a1a20] rounded-xl border border-[#2e6b6b]/30">
                                <button className="px-4 py-1.5 rounded-lg bg-[#2e6b6b]/40 text-white text-sm font-medium shadow-sm">
                                    All
                                </button>
                                <button className="px-4 py-1.5 rounded-lg text-gray-400 hover:text-white text-sm font-medium transition-colors">
                                    Unlocked
                                </button>
                                <button className="px-4 py-1.5 rounded-lg text-gray-400 hover:text-white text-sm font-medium transition-colors">
                                    Locked
                                </button>
                            </div>
                        </div>
                        {/* Masonry Grid */}
                        <div className="masonry-grid space-y-6 pb-20">
                            {/* Card 1: Unlocked - Fire (Streak) */}
                            <div className="break-inside-avoid relative group rounded-xl overflow-hidden border border-orange-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-fire">
                                {/* Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#331100] via-[#521800] to-[#1a0500] z-0" />
                                <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0 mix-blend-overlay" />
                                {/* Glow Orb */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500 rounded-full blur-[60px] opacity-60 z-0" />
                                <div className="relative z-10 p-6 flex flex-col h-full min-h-[220px] justify-between">
                                    <div className="flex justify-between items-start">
                                        <div className="size-12 rounded-lg bg-orange-500/20 flex items-center justify-center border border-orange-500/40 text-orange-400 shadow-[0_0_15px_rgba(255,128,0,0.3)]">
                                            <span className="material-symbols-outlined text-2xl">
                                                local_fire_department
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-mono text-orange-300/80 bg-orange-950/50 px-2 py-1 rounded border border-orange-500/20">
                                            RARE
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">
                                            Streak Master
                                        </h3>
                                        <p className="text-orange-100/70 text-sm mb-4">
                                            Maintained a 7-day focus streak without interruption.
                                        </p>
                                        <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                                            <span className="text-xs text-orange-200/50">
                                                Earned: 2 days ago
                                            </span>
                                            <button className="text-white hover:text-orange-400 transition-colors">
                                                <span className="material-symbols-outlined text-lg">
                                                    share
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card 2: Unlocked - Nebula (Deep Work) */}
                            <div className="break-inside-avoid relative group rounded-xl overflow-hidden border border-fuchsia-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-void">
                                {/* Background */}
                                <div className="absolute inset-0 bg-gradient-to-bl from-[#2e003e] via-[#1a0b2e] to-[#0f1414] z-0" />
                                {/* Generative effect */}
                                <div
                                    className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-40 mix-blend-screen"
                                    data-alt="Abstract purple nebula swirl"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBtzXw0-Z1JYXMY3kj-hWj_a0mmuA7Iyjo2oifO301LUege2Oz9GgwK0IT0in1uEtaEx6ulfc5wFLij-i20wVPFr0veBB4OIq-6aeAHsnlTpXlLU6o2uu0rcYuhzDgI9mCw9BCFW-VBbfgXhC5B_Bf5jEO-9AlC-pTCYIPFFlgQiWWuIdOuVuF6lvRLHKdqX7oTW27xEXL5ftgebGsv7ckaCKKHixJo8fn8KeIoHsKrv-eeGU-kW7M9OOnjwyGRtR1yrJ5TizzB-Nw")'
                                    }}
                                />
                                <div className="relative z-10 p-6 flex flex-col h-full min-h-[260px] justify-between">
                                    <div className="flex justify-between items-start">
                                        <div className="size-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center border border-fuchsia-500/40 text-fuchsia-300 shadow-[0_0_15px_rgba(217,70,239,0.3)]">
                                            <span className="material-symbols-outlined text-2xl">
                                                public
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-mono text-fuchsia-300/80 bg-fuchsia-950/50 px-2 py-1 rounded border border-fuchsia-500/20">
                                            EPIC
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-md">
                                            Gravity Well
                                        </h3>
                                        <p className="text-fuchsia-100/70 text-sm mb-4">
                                            Completed a continuous 4-hour session. You pulled tasks into
                                            your orbit.
                                        </p>
                                        <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                                            <span className="text-xs text-fuchsia-200/50">
                                                Earned: Yesterday
                                            </span>
                                            <button className="text-white hover:text-fuchsia-400 transition-colors">
                                                <span className="material-symbols-outlined text-lg">
                                                    share
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card 3: Locked - Mysterious */}
                            <div className="break-inside-avoid relative rounded-xl overflow-hidden border border-white/5 bg-[#1a1a20] group cursor-not-allowed">
                                {/* Blur Layer */}
                                <div className="p-6 opacity-30 filter blur-[2px] grayscale transition-all duration-500 group-hover:blur-[1px] group-hover:opacity-40">
                                    <div className="flex justify-between items-start mb-12">
                                        <div className="size-12 rounded-lg bg-gray-700 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-2xl">
                                                rocket_launch
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-1">Time Traveler</h3>
                                    <p className="text-gray-400 text-sm">
                                        Requires completing 50 sessions...
                                    </p>
                                </div>
                                {/* Lock Overlay */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                                    <div className="size-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center mb-2 shadow-lg">
                                        <span className="material-symbols-outlined text-gray-400 text-xl">
                                            lock
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-400 font-mono bg-black/60 px-2 py-1 rounded">
                                        Complete 3 more sessions
                                    </p>
                                </div>
                            </div>
                            {/* Card 4: Unlocked - Star (Onboarding) */}
                            <div className="break-inside-avoid relative group rounded-xl overflow-hidden border border-primary/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-neon">
                                {/* Background */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2424] to-[#0a1111] z-0" />
                                <div className="absolute top-[-50px] right-[-50px] w-40 h-40 rounded-full bg-primary/20 blur-[50px]" />
                                <div className="relative z-10 p-6 flex flex-col h-full justify-between">
                                    <div className="flex justify-between items-start mb-8">
                                        <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/30 text-primary shadow-[0_0_10px_rgba(0,229,230,0.2)]">
                                            <span className="material-symbols-outlined text-2xl">star</span>
                                        </div>
                                        <span className="text-[10px] font-mono text-primary/80 bg-[#0f2424] px-2 py-1 rounded border border-primary/20">
                                            COMMON
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">First Orbit</h3>
                                        <p className="text-gray-400 text-sm mb-4">
                                            Successfully completed system onboarding and profile setup.
                                        </p>
                                        <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                            <span className="text-xs text-gray-500">
                                                Earned: 1 week ago
                                            </span>
                                            <button className="text-white hover:text-primary transition-colors">
                                                <span className="material-symbols-outlined text-lg">
                                                    share
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card 5: Locked - Hidden */}
                            <div className="break-inside-avoid relative rounded-xl overflow-hidden border border-white/5 bg-[#1a1a20] group h-[200px]">
                                <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                                    <span className="material-symbols-outlined text-gray-600 text-5xl mb-2 opacity-50">
                                        question_mark
                                    </span>
                                    <p className="text-xs text-gray-500 font-mono uppercase tracking-widest">
                                        Secret Achievement
                                    </p>
                                </div>
                                {/* Subtle pattern */}
                                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800/20 to-transparent opacity-20" />
                            </div>
                            {/* Card 6: Unlocked - Flow (High Score) */}
                            <div className="break-inside-avoid relative group rounded-xl overflow-hidden border border-blue-500/30 transition-all duration-300 hover:scale-[1.02] shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                                {/* Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-[#050b14] to-[#02040a] z-0" />
                                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-500/10 to-transparent opacity-50" />
                                <div className="relative z-10 p-6 flex flex-col h-full min-h-[240px] justify-between">
                                    <div className="flex justify-between items-start">
                                        <div className="size-12 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/40 text-blue-300">
                                            <span className="material-symbols-outlined text-2xl">
                                                waves
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">Hyper Focus</h3>
                                        <p className="text-blue-200/70 text-sm mb-4">
                                            Entered flow state for 60 minutes. Your productivity score
                                            peaked.
                                        </p>
                                        {/* Mini Stat inside card */}
                                        <div className="bg-blue-950/50 rounded p-2 mb-4 border border-blue-500/20 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-blue-400 text-sm">
                                                trending_up
                                            </span>
                                            <span className="text-xs text-blue-200">+150 XP Earned</span>
                                        </div>
                                        <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                                            <span className="text-xs text-blue-200/50">
                                                Earned: 3 days ago
                                            </span>
                                            <button className="text-white hover:text-blue-400 transition-colors">
                                                <span className="material-symbols-outlined text-lg">
                                                    share
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Bottom Fade for smooth scroll exit visual */}
                        <div className="fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background-dark to-transparent pointer-events-none lg:left-80 z-10" />
                    </div>
                </main>
            </div>
        </>
    );
}
