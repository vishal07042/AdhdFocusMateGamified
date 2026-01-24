import React, { useState, useEffect } from 'react';

const BACKEND_URL = 'http://localhost:3000'; // Adjust if deployed

export default function OnlinePartners() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch(`${BACKEND_URL}/api/online-users`);
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data);
                }
            } catch (error) {
                console.error('Failed to fetch online users:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
        // Poll every 5 seconds to keep list fresh
        const interval = setInterval(fetchUsers, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Focus Grid | Find Partners</title>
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
                        "\n        body {\n            font-family: 'Space Grotesk', sans-serif;\n            background-color: #050505;\n        }\n        .shadow-glow-hover:hover {\n            box-shadow: 0 0 25px rgba(0, 255, 128, 0.15);\n        }\n        .animate-pulse-slow {\n            animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n        }\n    "
                }}
            />
            <div className="flex h-screen flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-6 bg-background-dark border-b border-border-dark shrink-0 z-20">
                    <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-white/50 cursor-pointer hover:text-white transition-colors">
                            arrow_back
                        </span>
                        <h1 className="text-white text-lg font-bold uppercase tracking-wider">
                            Focus Matrix
                        </h1>
                        <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                            {users.length} Online
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <input
                                className="bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-all w-64 focus:w-80 placeholder-white/20"
                                placeholder="Search tags, users..."
                                type="text"
                            />
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary transition-colors text-lg">
                                search
                            </span>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg border border-primary/20 transition-all group">
                            <span className="material-symbols-outlined text-lg">add_link</span>
                            <span className="text-sm font-bold">Quick Match</span>
                        </button>
                    </div>
                </header>
                <div className="flex flex-1 overflow-hidden">
                    {/* Filters Sidebar */}
                    <aside className="w-80 flex-none bg-background-dark border-r border-border-dark overflow-y-auto hidden lg:flex flex-col p-6 gap-8">
                        <h2 className="text-white text-xl font-bold mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">tune</span>
                            Refine Search
                        </h2>
                        {/* Status Filter */}
                        <div className="space-y-3">
                            <h3 className="text-white/50 text-xs font-bold uppercase tracking-widest">
                                Status
                            </h3>
                            <div className="flex flex-col gap-2">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="size-4 rounded border border-white/20 group-hover:border-primary flex items-center justify-center transition-colors bg-primary/10">
                                        <span className="material-symbols-outlined text-[10px] text-primary">
                                            check
                                        </span>
                                    </div>
                                    <span className="text-white text-sm font-medium">
                                        Available Now
                                    </span>
                                </label>
                            </div>
                        </div>
                    </aside>
                    {/* Main Grid */}
                    <main className="flex-1 overflow-y-auto bg-[#080808] p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">

                            {loading && <div className="text-white/50 text-sm animate-pulse col-span-full text-center">Scanning neural network for active operators...</div>}

                            {!loading && users.length === 0 && (
                                <div className="col-span-full flex flex-col items-center justify-center h-64 text-white/40">
                                    <span className="material-symbols-outlined text-4xl mb-4">signal_cellular_off</span>
                                    <p>No active operators found in this sector.</p>
                                </div>
                            )}

                            {users.map((user) => (
                                <div key={user.id} className="group relative flex flex-col bg-surface-dark border border-border-dark rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow-hover cursor-pointer">
                                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
                                        <div className="size-2 rounded-full bg-primary shadow-[0_0_8px_#00ff80]" />
                                        <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                                            Online
                                        </span>
                                    </div>
                                    <div className="h-32 bg-gray-800 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-90" />
                                        {/* Avatar/Cover */}
                                        <div
                                            className="w-full h-full bg-cover bg-center opacity-50 group-hover:opacity-70 transition-opacity transform group-hover:scale-105 duration-700"
                                            style={{
                                                backgroundImage: `url("${user.imageUrl || 'https://via.placeholder.com/300'}")`
                                            }}
                                        />
                                    </div>
                                    <div className="p-5 flex flex-col flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-white font-bold text-xl leading-none">
                                                    {user.username || user.firstName || 'Anonymous'}
                                                </h3>
                                                <p className="text-text-main text-xs mt-1">
                                                    Active Now
                                                </p>
                                            </div>
                                        </div>
                                        {/* Focus Activity Placeholder */}
                                        <div className="mb-4">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="size-2 rounded-full bg-primary animate-pulse-slow" />
                                                <p className="text-primary text-xs font-bold uppercase tracking-wider">
                                                    Ready to Focus
                                                </p>
                                            </div>
                                            <p className="text-white/60 text-sm line-clamp-2">
                                                User is online and ready for a session.
                                            </p>
                                        </div>
                                        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                            <div className="flex gap-2">
                                                {/* Tags placeholder */}
                                                <span className="px-2 py-1 rounded bg-black border border-white/10 text-[10px] text-white/50">
                                                    General
                                                </span>
                                            </div>
                                            <button className="size-8 rounded-full bg-primary text-black flex items-center justify-center hover:scale-110 transition-transform">
                                                <span className="material-symbols-outlined text-sm">
                                                    arrow_forward
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}