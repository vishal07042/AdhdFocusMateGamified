import React from 'react';

export default function OnlinePartners() {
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
                            1,248 Online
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
                        {/* Availability Filter */}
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
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <div className="size-4 rounded border border-white/20 group-hover:border-white/50 flex items-center justify-center transition-colors" />
                                    <span className="text-white/60 group-hover:text-white text-sm font-medium transition-colors">
                                        In Session
                                    </span>
                                </label>
                            </div>
                        </div>
                        {/* Work Architecture */}
                        <div className="space-y-3">
                            <h3 className="text-white/50 text-xs font-bold uppercase tracking-widest">
                                Work Mode
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                <button className="px-3 py-2 rounded-lg bg-surface-dark border border-primary/50 text-white text-xs font-bold hover:bg-white/5 transition-all text-left flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-primary" />
                                    Pomodoro
                                </button>
                                <button className="px-3 py-2 rounded-lg bg-surface-dark border border-border-dark text-white/60 text-xs font-bold hover:bg-white/5 hover:text-white transition-all text-left flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-blue-500" />
                                    Deep Work
                                </button>
                                <button className="px-3 py-2 rounded-lg bg-surface-dark border border-border-dark text-white/60 text-xs font-bold hover:bg-white/5 hover:text-white transition-all text-left flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-purple-500" />
                                    Flow
                                </button>
                                <button className="px-3 py-2 rounded-lg bg-surface-dark border border-border-dark text-white/60 text-xs font-bold hover:bg-white/5 hover:text-white transition-all text-left flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-orange-500" />
                                    Casual
                                </button>
                            </div>
                        </div>
                        {/* Tags */}
                        <div className="space-y-3">
                            <h3 className="text-white/50 text-xs font-bold uppercase tracking-widest">
                                Focus Tags
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/70 hover:text-white hover:border-white/30 cursor-pointer transition-all">
                                    #programming
                                </span>
                                <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/70 hover:text-white hover:border-white/30 cursor-pointer transition-all">
                                    #writing
                                </span>
                                <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/70 hover:text-white hover:border-white/30 cursor-pointer transition-all">
                                    #design
                                </span>
                                <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/70 hover:text-white hover:border-white/30 cursor-pointer transition-all">
                                    #study
                                </span>
                                <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/70 hover:text-white hover:border-white/30 cursor-pointer transition-all">
                                    #admin
                                </span>
                            </div>
                        </div>
                    </aside>
                    {/* Main Grid */}
                    <main className="flex-1 overflow-y-auto bg-[#080808] p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
                            {/* Card 1 */}
                            <div className="group relative flex flex-col bg-surface-dark border border-border-dark rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow-hover cursor-pointer">
                                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
                                    <div className="size-2 rounded-full bg-primary shadow-[0_0_8px_#00ff80]" />
                                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                                        Online
                                    </span>
                                </div>
                                <div className="h-32 bg-gray-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-90" />
                                    {/* Placeholder for Avatar/Cover */}
                                    <div
                                        className="w-full h-full bg-cover bg-center opacity-50 group-hover:opacity-70 transition-opacity transform group-hover:scale-105 duration-700"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjHRaPIqfh0xoWXpnpzrs3sB-nynm1ZgKHMIUf4UC1ONSqbhR7C7KBFc61Nzq9ALuE-Ur_4COwrHR4qT1W7917JA6FEn_B-1hhH-86VtOBaorr27WHb-zr0W-OzWxiHZechXjBBRitHFXGJhV-qoOfgR3HQnwLgg3nc6RSLRJ5u7sGqqxZ2bS3VNaGGgxVC3ulP6A7UpWfsEJ4z8hxeWaL4Qa7bvtUryv7nqKqjN9bZnJIzCsJ16f7h77A1oWNgJKLH3xOpWGmmWc")'
                                        }}
                                    />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-white font-bold text-xl leading-none">
                                                Alex_Dev
                                            </h3>
                                            <p className="text-text-main text-xs mt-1">
                                                San Francisco (PST)
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded text-[10px] font-bold text-white/60">
                                            <span className="material-symbols-outlined text-xs">
                                                local_fire_department
                                            </span>
                                            12
                                        </div>
                                    </div>
                                    {/* Focus Activity */}
                                    <div className="mb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="size-2 rounded-full bg-primary animate-pulse-slow" />
                                            <p className="text-primary text-xs font-bold uppercase tracking-wider">
                                                Coding Sprint
                                            </p>
                                        </div>
                                        <p className="text-white/60 text-sm line-clamp-2">
                                            Working on a React Native app. 50/10 Pomodoro. Silent mode.
                                        </p>
                                    </div>
                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-black border border-white/10 text-[10px] text-white/50">
                                                React
                                            </span>
                                            <span className="px-2 py-1 rounded bg-black border border-white/10 text-[10px] text-white/50">
                                                Typescript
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
                            {/* Card 2 */}
                            <div className="group relative flex flex-col bg-surface-dark border border-border-dark rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:border-white/30 cursor-pointer">
                                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
                                    <div className="size-2 rounded-full bg-orange-500" />
                                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                                        Busy
                                    </span>
                                </div>
                                <div className="h-32 bg-gray-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-90" />
                                    <div
                                        className="w-full h-full bg-cover bg-center opacity-50 group-hover:opacity-70 transition-opacity transform group-hover:scale-105 duration-700"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuByldcEqL8tcEx-onpHEBcRFpWFePqnGmXTg5DQLBmRj3g2W9V67A9MhMYXU4cRg7TJBBVhyT7Sk8L-wkvQRDK8AYcuqtE78IA8qwQcUXEV-lCjMOVZsQAzB3vo8BZTD5GzQSGQYP8mUFG1jARwCBfhsbFNlUOAYj62y9JRvCUrlWvbmVHvBb9107YWCT4cUZGAJJJLJ9AOIOTYz3UEum52AfwIy699pMlRShuUWl82ZYmZLDPVpkPADJIq_1gYmU633WByol9zt7Q")'
                                        }}
                                    />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-white font-bold text-xl leading-none">
                                                Sara_Writes
                                            </h3>
                                            <p className="text-text-main text-xs mt-1">London (GMT)</p>
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="size-2 rounded-full bg-orange-500" />
                                            <p className="text-orange-500 text-xs font-bold uppercase tracking-wider">
                                                Deep Writing
                                            </p>
                                        </div>
                                        <p className="text-white/60 text-sm line-clamp-2">
                                            Editing thesis chapter 4. No mic please. 90m session.
                                        </p>
                                    </div>
                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-black border border-white/10 text-[10px] text-white/50">
                                                Thesis
                                            </span>
                                            <span className="px-2 py-1 rounded bg-black border border-white/10 text-[10px] text-white/50">
                                                Academic
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card 3 */}
                            <div className="group relative flex flex-col bg-surface-dark border border-border-dark rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow-hover cursor-pointer">
                                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
                                    <div className="size-2 rounded-full bg-primary shadow-[0_0_8px_#00ff80]" />
                                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                                        Online
                                    </span>
                                </div>
                                <div className="h-32 bg-gray-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-90" />
                                    <div
                                        className="w-full h-full bg-cover bg-center opacity-50 group-hover:opacity-70 transition-opacity transform group-hover:scale-105 duration-700"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB15E3vkdHYQpL4hws9UBJFh6lP9mmimoNCJX93CZhNdrXltuVPsJ1BN8D9hhbhOClPqPOvRHP3NgQhQEcjejaGpfdE9AokW5ylNJQet9oGMa8jps7MtHmCZ4-TpPvGJNQD3UQqdRjflJHZUOQH6TN48cut5yxs7Mn062EJ4kM909Y7kv6eLI52AiiwrXBYgEisP4M1WLEXE7IYgUpQuu_lui1G9v83ftGeHMKg2eQQEan4MjPWLgaVDkMkjRZkg86p40YroHIMQ4Y")'
                                        }}
                                    />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-white font-bold text-xl leading-none">
                                                Design_Guy
                                            </h3>
                                            <p className="text-text-main text-xs mt-1">
                                                New York (EST)
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded text-[10px] font-bold text-white/60">
                                            <span className="material-symbols-outlined text-xs">
                                                local_fire_department
                                            </span>
                                            5
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="size-2 rounded-full bg-primary animate-pulse-slow" />
                                            <p className="text-primary text-xs font-bold uppercase tracking-wider">
                                                Creative Flow
                                            </p>
                                        </div>
                                        <p className="text-white/60 text-sm line-clamp-2">
                                            Ui Design for client. Lofi music. Mic casual.
                                        </p>
                                    </div>
                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-black border border-white/10 text-[10px] text-white/50">
                                                Figma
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
                            {/* Card 4 */}
                            <div className="group relative flex flex-col bg-surface-dark border border-border-dark rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:border-white/30 cursor-pointer">
                                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
                                    <div className="size-2 rounded-full bg-gray-500" />
                                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                                        Offline
                                    </span>
                                </div>
                                <div className="h-32 bg-gray-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-90" />
                                    <div
                                        className="w-full h-full bg-cover bg-center opacity-30 invert grayscale"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA7-MKGxztojAxuVyGRuxl2MEBxsuaTIvj5D1r85Xp15hJFuP1VnpsT787OBnP8VpWC56E-wanKBET9t6bOKXay47RZfOtSbJRSP5Tp5EHgT6sj0lwzsiq4rTUlDjWwuGQJfbuCqXtsD70Wnzy1FEOykcUL86GyeqqiDKp2Ih1DE4t55xFEWDlVbzsr_3JdQVPAVaShpq5cH9mwBncTyM2WhmQzhWiHg2DFO8xSUkN6EqDLWnKa7qSG9YpQdIGzz-tsJTXOXAdm9GE")'
                                        }}
                                    />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-white/50 font-bold text-xl leading-none">
                                                Ghost_User
                                            </h3>
                                            <p className="text-text-main text-xs mt-1">Unknown</p>
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <p className="text-white/30 text-sm italic">
                                            Last seen 2 hours ago
                                        </p>
                                    </div>
                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-black border border-white/10 text-[10px] text-white/30">
                                                N/A
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}