import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function SessionBooking() {
    const navigate = useNavigate();
    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Focus Forge | Session Command - Void Edition</title>
            <link
                href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
                rel="stylesheet"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                rel="stylesheet"
            />
            <style
                dangerouslySetInnerHTML={{
                    __html:
                        "\n        .material-symbols-outlined {\n            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;\n        }\n        .glow-primary {\n            box-shadow: 0 0 10px #00ffcc;\n        }\n        .glow-pulse {\n            box-shadow: 0 0 25px rgba(0, 255, 204, 0.6);\n        }\n        .glass-panel {\n            background: #000000;\n            border: 1px solid #1a1a1a;\n        }\n        .modal-void {\n            background: #000000;\n            border: 1px solid #00ffcc;\n            box-shadow: 0 0 15px rgba(0, 255, 204, 0.3);\n        }\n        .node-active {\n            box-shadow: 0 0 8px #00ffcc;\n        }::-webkit-scrollbar {\n            width: 8px;\n        }\n        ::-webkit-scrollbar-track {\n            background: #000; \n        }\n        ::-webkit-scrollbar-thumb {\n            background: #333; \n            border-radius: 4px;\n        }\n        ::-webkit-scrollbar-thumb:hover {\n            background: #00ffcc; \n        }\n    "
                }}
            />
            <div className="flex h-screen overflow-hidden bg-void">
                <aside className="w-72 bg-transparent flex flex-col justify-between p-6 z-10">
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <div className="size-12 rounded-xl bg-black border border-primary/50 flex items-center justify-center glow-primary">
                                <span className="material-symbols-outlined text-primary text-3xl">
                                    bolt
                                </span>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold tracking-tight text-white">
                                    Focus Forge
                                </h1>
                                <p className="text-xs text-primary font-medium uppercase tracking-widest">
                                    Lvl 24 Void Walker
                                </p>
                            </div>
                        </div>
                        <nav className="flex flex-col gap-2">
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:text-primary transition-all text-gray-500 group"
                                href="#"
                            >
                                <span className="material-symbols-outlined group-hover:glow-primary transition-all">
                                    dashboard
                                </span>
                                <span className="font-medium">Dashboard</span>
                            </a>
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-primary font-bold"
                                href="#"
                            >
                                <span
                                    className="material-symbols-outlined transition-none glow-primary"
                                    style={{ fontVariationSettings: '"FILL" 1' }}
                                >
                                    calendar_today
                                </span>
                                <span className="glow-primary">Sessions</span>
                            </a>
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:text-primary transition-all text-gray-500 group"
                                href="#"
                            >
                                <span className="material-symbols-outlined group-hover:glow-primary transition-all">
                                    local_fire_department
                                </span>
                                <span>Forge Room</span>
                            </a>
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:text-primary transition-all text-gray-500 group"
                                href="#"
                            >
                                <span className="material-symbols-outlined group-hover:glow-primary transition-all">
                                    shopping_cart
                                </span>
                                <span>XP Shop</span>
                            </a>
                            <a
                                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:text-primary transition-all text-gray-500 group"
                                href="#"
                            >
                                <span className="material-symbols-outlined group-hover:glow-primary transition-all">
                                    settings
                                </span>
                                <span>Settings</span>
                            </a>
                        </nav>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="p-4 rounded-2xl bg-black border border-primary/30 flex flex-col gap-3">
                            <div className="flex items-center gap-2 text-primary">
                                <span className="material-symbols-outlined text-sm">groups</span>
                                <span className="text-xs font-bold uppercase tracking-tighter">
                                    948 Drifters Active
                                </span>
                            </div>
                            <button className="w-full bg-transparent border border-primary text-primary hover:bg-primary hover:text-black py-3 rounded-xl font-black uppercase tracking-tighter transition-all hover:glow-pulse">
                                Find Partner Now
                            </button>
                        </div>
                        <div className="flex items-center gap-3 px-2">
                            <div
                                className="size-10 rounded-full bg-cover bg-center border border-primary/40 grayscale hover:grayscale-0 transition-all"
                                data-alt="Avatar of user profile"
                                style={{
                                    backgroundImage:
                                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDYJc25U0cqTcBcTi8hzDEclEr3qnScxEKnqDzj9rn1inU_pb_LVMixv7LqAZ6c1Tq0dh-n0G3ERWqrGfE3_x0-oS5q2nZp3U7Biz7jSj7SkbWbD66Ar86m45I-eTEm5e7PaEz3tfkTjBUmXp37WTkqCWKcsspvLTuVPCyn58hq9n68EIKEdE7jAlQ5UqFwbwePvsS80TlSdbWRyFXxlvOERhj23rptrgALS-3pEIVCyqxvUHltXiW2JnkOCFXkgVLmCkkEUJUOQw")'
                                }}
                            />
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-bold text-white truncate text-ellipsis">
                                    Alex "Ghost" Vance
                                </p>
                                <div className="w-full bg-gray-900 h-1 rounded-full mt-2">
                                    <div className="bg-primary h-full rounded-full w-3/4 shadow-[0_0_10px_#00ffcc]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
                <main className="flex-1 overflow-y-auto bg-void relative">
                    <div className="p-8 pb-0">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <h2 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">
                                    Session Command{" "}
                                    <span className="text-primary text-sm tracking-widest align-middle ml-2 font-mono">
                                        {/* VOID_MODE */}
                                        // VOID_MODE
                                    </span>
                                </h2>
                                <p className="text-gray-500 max-w-md">
                                    Initialize your focus protocol. The void is quiet. Focus is
                                    absolute.
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex flex-col gap-1 items-end">
                                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                                        Global Status
                                    </span>
                                    <div className="flex items-center gap-2 bg-black px-4 py-2 rounded-lg border border-gray-800">
                                        <div className="size-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_#00ffcc]" />
                                        <span className="text-sm font-mono text-white">
                                            SYSTEM_NOMINAL
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-black p-6 rounded-2xl border border-gray-900 hover:border-primary/50 transition-colors">
                                <p className="text-gray-600 text-xs font-bold uppercase tracking-widest mb-1">
                                    Potential Yield
                                </p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-black text-white">+1,250 XP</span>
                                    <span className="text-primary text-sm font-bold drop-shadow-[0_0_5px_#00ffcc]">
                                        +15%
                                    </span>
                                </div>
                            </div>
                            <div className="bg-black p-6 rounded-2xl border border-gray-900 hover:border-orange-500/50 transition-colors">
                                <p className="text-gray-600 text-xs font-bold uppercase tracking-widest mb-1">
                                    Focus Streak
                                </p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-black text-white">5 DAYS</span>
                                    <span className="text-orange-500 text-sm font-bold drop-shadow-[0_0_5px_rgba(249,115,22,0.8)]">
                                        STREAK_ACTIVE
                                    </span>
                                </div>
                            </div>
                            <div className="bg-black p-6 rounded-2xl border border-gray-900 hover:border-blue-500/50 transition-colors">
                                <p className="text-gray-600 text-xs font-bold uppercase tracking-widest mb-1">
                                    Unlocked Perks
                                </p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-black text-white">3 SLOTS</span>
                                    <span className="text-blue-500 text-sm font-bold drop-shadow-[0_0_5px_rgba(59,130,246,0.8)]">
                                        PREMIUM
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">
                                    event_available
                                </span>
                                DEPLOYMENT GRID
                            </h3>
                            <div className="flex bg-black p-1 rounded-lg border border-gray-800">
                                <button className="px-4 py-1.5 rounded-md text-xs font-bold border border-primary text-primary shadow-[0_0_5px_rgba(0,255,204,0.3)] bg-black">
                                    MONTH
                                </button>
                                <button className="px-4 py-1.5 rounded-md text-xs font-bold text-gray-600 hover:text-white transition-colors">
                                    WEEK
                                </button>
                            </div>
                        </div>
                        <div className="bg-black border border-gray-900 rounded-3xl p-8 mb-12">
                            <div className="flex items-center justify-between mb-8">
                                <button className="size-10 flex items-center justify-center rounded-xl bg-black border border-gray-800 hover:border-primary text-white transition-colors">
                                    <span className="material-symbols-outlined">chevron_left</span>
                                </button>
                                <h4 className="text-2xl font-black text-white uppercase tracking-tighter italic">
                                    October 2023
                                </h4>
                                <button className="size-10 flex items-center justify-center rounded-xl bg-black border border-gray-800 hover:border-primary text-white transition-colors">
                                    <span className="material-symbols-outlined">chevron_right</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-7 gap-px bg-gray-900 border border-gray-900 rounded-xl overflow-hidden">
                                <div className="bg-black py-4 text-center text-[10px] font-black text-gray-600 tracking-[0.2em]">
                                    SUN
                                </div>
                                <div className="bg-black py-4 text-center text-[10px] font-black text-gray-600 tracking-[0.2em]">
                                    MON
                                </div>
                                <div className="bg-black py-4 text-center text-[10px] font-black text-gray-600 tracking-[0.2em]">
                                    TUE
                                </div>
                                <div className="bg-black py-4 text-center text-[10px] font-black text-gray-600 tracking-[0.2em]">
                                    WED
                                </div>
                                <div className="bg-black py-4 text-center text-[10px] font-black text-gray-600 tracking-[0.2em]">
                                    THU
                                </div>
                                <div className="bg-black py-4 text-center text-[10px] font-black text-gray-600 tracking-[0.2em]">
                                    FRI
                                </div>
                                <div className="bg-black py-4 text-center text-[10px] font-black text-gray-600 tracking-[0.2em]">
                                    SAT
                                </div>
                                <div className="bg-black/80 h-32 p-3" />
                                <div className="bg-black/80 h-32 p-3" />
                                <div className="bg-black/80 h-32 p-3" />
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">01</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">02</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-primary drop-shadow-[0_0_5px_#00ffcc]">
                                        03
                                    </span>
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="size-1.5 rounded-full bg-primary node-active shadow-[0_0_10px_#00ffcc]" />
                                    </div>
                                    <div className="absolute bottom-3 left-3 flex gap-1">
                                        <div className="size-1 bg-primary rounded-full shadow-[0_0_5px_#00ffcc]" />
                                        <div className="size-1 bg-primary rounded-full shadow-[0_0_5px_#00ffcc]" />
                                    </div>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">04</span>
                                </div>
                                <div className="bg-black border border-primary h-32 p-3 group relative cursor-pointer shadow-[inset_0_0_20px_rgba(0,255,204,0.1)]">
                                    <span className="text-sm font-black text-primary drop-shadow-[0_0_5px_#00ffcc]">
                                        05
                                    </span>
                                    <div className="mt-2 space-y-1">
                                        <div className="border border-primary/50 rounded px-1.5 py-0.5 bg-black">
                                            <p className="text-[9px] font-black text-primary leading-tight uppercase">
                                                Active Slot
                                            </p>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-3 right-3 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-lg animate-pulse">
                                            radar
                                        </span>
                                    </div>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">06</span>
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <div className="size-1.5 rounded-full bg-primary/20" />
                                    </div>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">07</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">08</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">09</span>
                                    <div className="absolute bottom-3 left-3 flex gap-1">
                                        <div className="size-1 bg-primary rounded-full shadow-[0_0_5px_#00ffcc]" />
                                    </div>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">10</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">11</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">12</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">13</span>
                                </div>
                                <div className="bg-black hover:bg-gray-900 transition-colors h-32 p-3 group relative cursor-pointer">
                                    <span className="text-sm font-bold text-gray-700">14</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
                        <div className="w-full max-w-xl modal-void rounded-[2rem] shadow-2xl overflow-hidden transform scale-100 animate-in fade-in zoom-in duration-300 relative">
                            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,1)] z-10" />
                            <div className="p-8 pb-0 flex justify-between items-start relative z-20">
                                <div>
                                    <h2 className="text-3xl font-black text-white italic tracking-tighter flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary text-4xl drop-shadow-[0_0_10px_#00ffcc]">
                                            rocket_launch
                                        </span>
                                        INITIALIZE SESSION
                                    </h2>
                                    <p className="text-gray-500 mt-1">
                                        Configure your focus protocol for Oct 12, 2023
                                    </p>
                                </div>
                                <button className="size-10 rounded-full hover:bg-gray-900 flex items-center justify-center text-gray-500 hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>
                            <div className="p-8 space-y-8 relative z-20">
                                <div>
                                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4 block drop-shadow-[0_0_3px_rgba(0,255,204,0.5)]">
                                        Time Protocol (Duration)
                                    </label>
                                    <div className="grid grid-cols-4 gap-3">
                                        <button className="bg-black border border-gray-800 py-4 rounded-xl text-center group hover:border-primary hover:shadow-[0_0_10px_rgba(0,255,204,0.3)] transition-all">
                                            <span className="text-xl font-black text-gray-400 block group-hover:text-primary transition-colors">
                                                25
                                            </span>
                                            <span className="text-[10px] font-bold text-gray-600 uppercase">
                                                Pomodoro
                                            </span>
                                        </button>
                                        <button className="bg-black border border-primary py-4 rounded-xl text-center shadow-[0_0_15px_rgba(0,255,204,0.2)]">
                                            <span className="text-xl font-black text-primary block drop-shadow-[0_0_5px_#00ffcc]">
                                                50
                                            </span>
                                            <span className="text-[10px] font-bold text-primary uppercase">
                                                Standard
                                            </span>
                                        </button>
                                        <button className="bg-black border border-gray-800 py-4 rounded-xl text-center group hover:border-primary hover:shadow-[0_0_10px_rgba(0,255,204,0.3)] transition-all">
                                            <span className="text-xl font-black text-gray-400 block group-hover:text-primary transition-colors">
                                                90
                                            </span>
                                            <span className="text-[10px] font-bold text-gray-600 uppercase">
                                                Deep Work
                                            </span>
                                        </button>
                                        <button className="bg-black border border-gray-800 py-4 rounded-xl text-center group hover:border-primary hover:shadow-[0_0_10px_rgba(0,255,204,0.3)] transition-all">
                                            <span className="text-xl font-black text-gray-400 block group-hover:text-primary transition-colors">
                                                120
                                            </span>
                                            <span className="text-[10px] font-bold text-gray-600 uppercase">
                                                Endurance
                                            </span>
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-3 block drop-shadow-[0_0_3px_rgba(0,255,204,0.5)]">
                                        Primary Objective
                                    </label>
                                    <div className="relative">
                                        <textarea
                                            className="w-full bg-black border border-gray-800 rounded-2xl p-4 text-white focus:border-primary focus:ring-0 focus:shadow-[0_0_15px_rgba(0,255,204,0.2)] placeholder:text-gray-700 transition-all"
                                            placeholder="What core task are you forging today?"
                                            rows={3}
                                            defaultValue={""}
                                        />
                                        <span className="absolute right-4 bottom-4 text-[10px] font-bold text-gray-600 uppercase">
                                            AI Hint: Be specific
                                        </span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="flex items-center justify-between p-4 rounded-2xl bg-black border border-gray-800">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-gray-300">
                                                Cam Active
                                            </span>
                                            <span className="text-[10px] text-gray-600">
                                                Visual body-doubling
                                            </span>
                                        </div>
                                        <div className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-gray-900 transition-colors duration-200 ease-in-out">
                                            <span className="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-gray-600 shadow ring-0 transition duration-200 ease-in-out" />
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between p-4 rounded-2xl bg-black border border-primary/50 shadow-[0_0_10px_rgba(0,255,204,0.1)]">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-primary">
                                                Microphone Off
                                            </span>
                                            <span className="text-[10px] text-primary/60">
                                                Silent co-working
                                            </span>
                                        </div>
                                        <div className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-primary transition-colors duration-200 ease-in-out">
                                            <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-black shadow ring-0 transition duration-200 ease-in-out" />
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full bg-primary py-5 rounded-2xl text-black font-black text-lg uppercase tracking-widest glow-pulse hover:scale-[1.01] transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(0,255,204,0.4)]" onClick={() => navigate('/PartnerMatchingArena')}>
                                    <span className="material-symbols-outlined font-black">bolt</span>
                                    IGNITE FOCUS SESSION
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-1/4 -right-24 size-96 bg-primary/5 rounded-full blur-[150px] pointer-events-none opacity-20" />
                    <div className="absolute bottom-1/4 -left-24 size-96 bg-primary/5 rounded-full blur-[150px] pointer-events-none opacity-20" />
                </main>
            </div>
        </>
    );
}
