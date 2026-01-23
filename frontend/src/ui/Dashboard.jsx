import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const navigate = useNavigate();
    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Neuro-Flow Genesis | Dashboard</title>
            <link
                href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Noto+Sans:wght@400;500;700&display=swap"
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
                        "\n        body {\n            font-family: 'Space Grotesk', sans-serif;\n            background-color: #000000;\n        }\n        .glow-border {\n            border: 1px solid rgba(0, 255, 128, 0.15);\n            box-shadow: 0 0 15px rgba(0, 255, 128, 0.05);\n        }\n        .glow-text {\n            text-shadow: 0 0 10px rgba(0, 255, 128, 0.4);\n        }\n        .neon-accent {\n            background: linear-gradient(135deg, #00ff80 0%, #00a35c 100%);\n        }\n        .bento-card {\n            background: #0a0a0a;\n            border: 1px solid #1a1a1a;\n            transition: all 0.3s ease;\n        }\n        .bento-card:hover {\n            border-color: #00ff80;\n            box-shadow: 0 0 20px rgba(0, 255, 128, 0.1);\n        }\n        .sidebar-active {\n            background: rgba(0, 255, 128, 0.1);\n            color: #00ff80;\n            border-right: 2px solid #00ff80;\n        }\n    "
                }}
            />
            <div className="flex min-h-screen overflow-hidden">
                {/* SIDEBAR */}
                <aside className="w-64 border-r border-border-mute flex flex-col justify-between p-6 bg-background-dark shrink-0">
                    <div className="flex flex-col gap-8">
                        {/* Branding */}
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-lg bg-primary flex items-center justify-center text-background-dark">
                                <span className="material-symbols-outlined font-bold">bolt</span>
                            </div>
                            <div>
                                <h1 className="text-white text-lg font-bold leading-none tracking-tight">
                                    Neuro-Flow
                                </h1>
                                <p className="text-primary/60 text-[10px] uppercase tracking-widest font-bold">
                                    Genesis v1.0
                                </p>
                            </div>
                        </div>
                        {/* Navigation */}
                        <nav className="flex flex-col gap-2">
                            <div className="flex items-center gap-3 px-4 py-3 rounded-lg sidebar-active group cursor-pointer">
                                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
                                    grid_view
                                </span>
                                <p className="text-sm font-medium">Command Center</p>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                                <span className="material-symbols-outlined">schedule</span>
                                <p className="text-sm font-medium">Sessions</p>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                                <span className="material-symbols-outlined">insights</span>
                                <p className="text-sm font-medium">Neural Stats</p>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                                <span className="material-symbols-outlined">military_tech</span>
                                <p className="text-sm font-medium">Achievements</p>
                            </div>
                        </nav>
                        {/* Streak Counter Widget */}
                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 mt-4">
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-[10px] uppercase text-primary font-bold tracking-widest">
                                    Live Streak
                                </p>
                                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-black text-white glow-text">14</span>
                                <span className="text-sm text-primary/80">DAYS</span>
                            </div>
                            <div className="mt-2 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-2/3" />
                            </div>
                        </div>
                    </div>
                    {/* Profile / Settings */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-all">
                            <div className="size-10 rounded-full border-2 border-primary/30 p-0.5">
                                <div
                                    className="w-full h-full rounded-full bg-cover bg-center"
                                    data-alt="User profile avatar close up"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCTB9XFa2fJKx9ezW3I2DwbsCUkfIwyyMooMBAXy5fxTRVTBhhh9NXRC1rKjnJNvR0etKEDD4nI8-UZ5c96HdtTD6ZgfLS9V3QczzIpUukkGHiVLWj8LkloUZPAm-zwE4qgGxVGSjj1X2JSdAepTD79DbShnIcimZO4JtHV7GIQrb7ux9V-wUnobnXMod8hdRt6roAzjdXLpvxc4r9j-DgqulInjEQcOxVVVTZybgy0t71aBuJCvT9jEpIy_QHbrw4ljYiYlKxRsHk")'
                                    }}
                                />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-sm font-bold">Agent Zero</p>
                                <p className="text-xs text-white/40">Level 12 Focus Adept</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 px-4 py-2 text-white/40 hover:text-white cursor-pointer">
                            <span className="material-symbols-outlined text-xl">settings</span>
                            <span className="text-xs font-medium uppercase tracking-widest">
                                Configuration
                            </span>
                        </div>
                    </div>
                </aside>
                {/* MAIN CONTENT */}
                <main className="flex-1 overflow-y-auto bg-background-dark p-10">
                    <div className="max-w-5xl mx-auto space-y-10">
                        {/* Page Heading */}
                        <header className="flex flex-col gap-2">
                            <h2 className="text-white text-5xl font-black leading-tight tracking-tighter">
                                Welcome back,{" "}
                                <span className="text-primary glow-text underline decoration-primary/20 underline-offset-8">
                                    Agent.
                                </span>
                            </h2>
                            <p className="text-white/40 text-lg max-w-xl">
                                Focus mode initialized. Cognitive load is optimal. Your current
                                objectives are standing by.
                            </p>
                        </header>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Current Streak */}
                            <div className="bento-card rounded-xl p-8 flex flex-col gap-4 relative overflow-hidden group">
                                <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined text-8xl text-primary">
                                        local_fire_department
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-xl">
                                        local_fire_department
                                    </span>
                                    <p className="text-white/60 text-sm font-medium uppercase tracking-widest">
                                        Current Streak
                                    </p>
                                </div>
                                <div>
                                    <p className="text-4xl font-black text-white glow-text">
                                        14 Days 🔥
                                    </p>
                                    <p className="text-primary text-sm font-medium mt-1">
                                        +2% efficiency spike
                                    </p>
                                </div>
                            </div>
                            {/* Total Focus */}
                            <div className="bento-card rounded-xl p-8 flex flex-col gap-4 relative overflow-hidden group">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-xl">
                                        hourglass_empty
                                    </span>
                                    <p className="text-white/60 text-sm font-medium uppercase tracking-widest">
                                        Focus Hours
                                    </p>
                                </div>
                                <div>
                                    <p className="text-4xl font-black text-white glow-text">
                                        128.5 hrs
                                    </p>
                                    <div className="mt-4 flex flex-col gap-2">
                                        <div className="flex justify-between text-[10px] text-white/40 font-bold uppercase tracking-tighter">
                                            <span>Weekly Goal Progress</span>
                                            <span className="text-primary">82%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary rounded-full"
                                                style={{ width: "82%" }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* XP Progression */}
                            <div className="bento-card rounded-xl p-8 flex flex-col gap-4 relative overflow-hidden group border-primary/20">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-xl">
                                        military_tech
                                    </span>
                                    <p className="text-white/60 text-sm font-medium uppercase tracking-widest">
                                        Experience
                                    </p>
                                </div>
                                <div>
                                    <p className="text-4xl font-black text-white">Level 12</p>
                                    <div className="mt-4 space-y-2">
                                        <div className="flex justify-between text-[10px] text-white/40 font-bold uppercase">
                                            <span>850 / 1000 XP</span>
                                            <span className="text-primary">150 until lvl 13</span>
                                        </div>
                                        <div className="h-3 w-full bg-white/5 rounded-full p-0.5 overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-primary/40 to-primary rounded-full"
                                                style={{ width: "85%" }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Quick Actions Control Center */}
                        <section className="space-y-6">
                            <h3 className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] px-1">
                                Control Center
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <button className="flex items-center justify-between p-1 bg-primary hover:bg-primary/90 text-background-dark rounded-xl group transition-all duration-300 shadow-[0_0_30px_rgba(0,255,128,0.2)]"  onClick={() => navigate('/sessionbooking')}>
                                    <div className="flex items-center gap-4 pl-6">
                                        <span className="material-symbols-outlined text-3xl font-bold">
                                            bolt
                                        </span>
                                        <div className="text-left">
                                            <p className="text-lg font-black leading-none">
                                                START INSTANT SESSION
                                            </p>
                                            <p className="text-xs font-bold opacity-60">
                                                Initialize Body-Doubling Matrix
                                            </p>
                                        </div>
                                    </div>
                                    <div className="size-14 bg-background-dark/20 rounded-lg flex items-center justify-center m-1 group-hover:translate-x-1 transition-transform">
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </div>
                                </button>
                                <button
                                    onClick={() => navigate('/calendar')}
                                    className="flex items-center justify-between p-1 bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 group transition-all duration-300"
                                >
                                    <div className="flex items-center gap-4 pl-6">
                                        <span className="material-symbols-outlined text-3xl">
                                            event_repeat
                                        </span>
                                        <div className="text-left">
                                            <p className="text-lg font-black leading-none uppercase">
                                                Schedule for Later
                                            </p>
                                            <p className="text-xs font-bold text-white/40">
                                                Queue Neural Calibration
                                            </p>
                                        </div>
                                    </div>
                                    <div className="size-14 bg-white/5 rounded-lg flex items-center justify-center m-1 group-hover:scale-105 transition-transform">
                                        <span className="material-symbols-outlined text-white/40">
                                            add
                                        </span>
                                    </div>
                                </button>
                            </div>
                        </section>
                        {/* Upcoming Sessions List */}
                        <section className="space-y-6 pb-20">
                            <div className="flex justify-between items-center px-1">
                                <h3 className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">
                                    Upcoming Sessions
                                </h3>
                                <a
                                    className="text-[10px] text-primary hover:underline font-bold uppercase tracking-widest"
                                    href="#"
                                >
                                    View Full Log
                                </a>
                            </div>
                            <div className="flex flex-col gap-3">
                                {/* Session Row 1 */}
                                <div className="bento-card rounded-xl p-5 flex items-center justify-between group">
                                    <div className="flex items-center gap-6">
                                        <div className="flex flex-col items-center border-r border-white/10 pr-6">
                                            <p className="text-2xl font-black">14:00</p>
                                            <p className="text-[10px] text-white/40 uppercase font-bold tracking-tighter">
                                                Today
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-white font-bold text-lg">
                                                Deep Work: Terminal Velocity
                                            </p>
                                            <div className="flex items-center gap-4 mt-1">
                                                <div className="flex -space-x-2">
                                                    <div
                                                        className="size-6 rounded-full border border-background-dark bg-cover bg-center"
                                                        data-alt="User avatar small"
                                                        style={{
                                                            backgroundImage:
                                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBgB002xwfTHcgV4UEsGxU1hbIMf-HVK92DHB-mHlDRBp0tLVNERZN9vZovAFuNCdDnqiGygLL5lLVbEJSWTdpoH5Q3b2lYw9L8BNrjs2rZ76trxHIRwu0SEYCnBWjBWxUxOPb2We7NkkpojI-lwnQcec16jnXN6XhT6eXm9srTjrKCLVl9dgg_pSMk1eg9A4kIQCjXX8_7T34pRGlNXXQNmsQjdCwkVKgfC4jqbS6ZSl0pzWn5sP1NENMKwom_BPeZjhaFIyZy3G8")'
                                                        }}
                                                    />
                                                    <div
                                                        className="size-6 rounded-full border border-background-dark bg-cover bg-center"
                                                        data-alt="User avatar small 2"
                                                        style={{
                                                            backgroundImage:
                                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDQNNaJ12sMQNuPezBV_OtcCXnVlWifIkQST9QPwpMxluR5UGgiE1gi_8ZLqKvx0hijfwT3yC31AW27p2byVoO_3T3kQxAgOACEWSVg4pSdrYd7zGemcS2Y74swjPgIhSwFDmcBr0y_AeK2YT_QGHCfUv82lqfZsOyi6d2DypDALnOvwWHtDSfttgFzZ9uw3nD-uXc5tfwiFnAP6PREKbe-qpjA77DJFo_kFQmJFofu2wsV7AErbc3CSfkYh2_d34LSMMdx_YHKu3Y")'
                                                        }}
                                                    />
                                                    <div className="size-6 rounded-full border border-background-dark bg-white/10 flex items-center justify-center text-[8px] font-bold">
                                                        +8
                                                    </div>
                                                </div>
                                                <span className="text-white/30 text-xs">•</span>
                                                <span className="text-xs text-white/40 font-medium">
                                                    90 Minute Sprints
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="px-6 py-2.5 rounded-lg border border-primary/40 text-primary text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-background-dark transition-all">
                                        Join Matrix
                                    </button>
                                </div>
                                {/* Session Row 2 */}
                                <div className="bento-card rounded-xl p-5 flex items-center justify-between group">
                                    <div className="flex items-center gap-6">
                                        <div className="flex flex-col items-center border-r border-white/10 pr-6 opacity-40">
                                            <p className="text-2xl font-black">16:30</p>
                                            <p className="text-[10px] uppercase font-bold tracking-tighter">
                                                Today
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-white font-bold text-lg">
                                                Focus Flow: Minimalist Hub
                                            </p>
                                            <div className="flex items-center gap-4 mt-1">
                                                <div className="flex -space-x-2">
                                                    <div
                                                        className="size-6 rounded-full border border-background-dark bg-cover bg-center"
                                                        data-alt="User avatar small 3"
                                                        style={{
                                                            backgroundImage:
                                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBt-_Fc4KT9Rt00a5__SyIuS4d19Dn3f_CW8EC8xpMyp3zHckghnkw6YkDpD5N5ZkGNM8je-ch5YzZan_0R0PYMuf08e7pAci5uBOyEzBcrDLnAAaDk7ATuVTpASajwG1ltm5chaPnuxBkCLEay4KiUtbPfI2V4GLezr5zXD3ARAPjlwUfK4ulnkwe3kmdRvEJvZzodyDDJLivCHdtDt1CfiiwFDpaU1gKuyvSa_aXHs1uZkpB4k7kVZHcOlgiBhg0SqKuneoGaH6A")'
                                                        }}
                                                    />
                                                    <div className="size-6 rounded-full border border-background-dark bg-white/10 flex items-center justify-center text-[8px] font-bold">
                                                        +3
                                                    </div>
                                                </div>
                                                <span className="text-white/30 text-xs">•</span>
                                                <span className="text-xs text-white/40 font-medium">
                                                    Pomodoro 25/5
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="px-6 py-2.5 rounded-lg border border-white/10 text-white/40 text-xs font-bold uppercase tracking-widest hover:border-white transition-all">
                                        Waitlist
                                    </button>
                                </div>
                            </div>
                        </section>
                    </div>
                </main>
            </div>
        </>
    );
}
