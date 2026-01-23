import React from 'react';

export default function Badges() {
    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Focus Forge | Badges</title>
            <link
                href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
                rel="stylesheet"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                rel="stylesheet"
            />
            <div className="bg-black text-white min-h-screen font-sans">
                <header className="p-6 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">military_tech</span>
                        </div>
                        <h1 className="text-xl font-bold">Badges & Achievements</h1>
                    </div>
                </header>
                <main className="p-6 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Streak Master Badge */}
                        <div className="bg-surface-dark border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-primary/50 transition-colors">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-symbols-outlined text-9xl">local_fire_department</span>
                            </div>
                            <div className="relative z-10">
                                <div className="size-16 rounded-full bg-orange-500/20 flex items-center justify-center mb-4 text-orange-500 border border-orange-500/30">
                                    <span className="material-symbols-outlined text-3xl">local_fire_department</span>
                                </div>
                                <h3 className="text-lg font-bold mb-1">Streak Master</h3>
                                <p className="text-sm text-gray-400 mb-4">Maintain a 7-day focus streak.</p>
                                <div className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded w-fit">
                                    Unlocked
                                </div>
                            </div>
                        </div>

                        {/* Early Bird Badge */}
                        <div className="bg-surface-dark border border-white/10 rounded-xl p-6 relative overflow-hidden group hover:border-primary/50 transition-colors">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-symbols-outlined text-9xl">wb_sunny</span>
                            </div>
                            <div className="relative z-10">
                                <div className="size-16 rounded-full bg-yellow-500/20 flex items-center justify-center mb-4 text-yellow-500 border border-yellow-500/30">
                                    <span className="material-symbols-outlined text-3xl">wb_sunny</span>
                                </div>
                                <h3 className="text-lg font-bold mb-1">Early Bird</h3>
                                <p className="text-sm text-gray-400 mb-4">Complete a session before 8 AM.</p>
                                <div className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded w-fit">
                                    Unlocked
                                </div>
                            </div>
                        </div>

                        {/* Focus Zen (Locked) */}
                        <div className="bg-surface-dark border border-white/5 rounded-xl p-6 relative overflow-hidden opacity-70 grayscale hover:grayscale-0 transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <span className="material-symbols-outlined text-9xl">self_improvement</span>
                            </div>
                            <div className="relative z-10">
                                <div className="size-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-500 border border-blue-500/30">
                                    <span className="material-symbols-outlined text-3xl">lock</span>
                                </div>
                                <h3 className="text-lg font-bold mb-1">Focus Zen</h3>
                                <p className="text-sm text-gray-400 mb-4">Accumulate 100 hours of focus time.</p>
                                <div className="mt-2 w-full bg-white/10 rounded-full h-1.5">
                                    <div className="bg-blue-500 h-1.5 rounded-full w-2/3"></div>
                                </div>
                                <p className="text-[10px] text-right mt-1 text-blue-400">67/100 Hours</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
