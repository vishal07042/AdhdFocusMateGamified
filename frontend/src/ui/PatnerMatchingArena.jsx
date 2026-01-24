import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PartnerMatchingArena() {
    const navigate = useNavigate();

    const handleSyncUp = () => {
        // Generate a unique room ID
        const roomId = Math.random().toString(36).substring(7);
        // Navigate to video room
        navigate(`/room/${roomId}`);
    };

    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Partner Matching Arena</title>
            {/* Fonts and Icons */}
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
            {/* Theme Configuration */}
            <style
                dangerouslySetInnerHTML={{
                    __html:
                        "\n        /* Custom scrollbar hide */\n        .no-scrollbar::-webkit-scrollbar {\n            display: none;\n        }\n        .no-scrollbar {\n            -ms-overflow-style: none;\n            scrollbar-width: none;\n        }\n        \n        /* Star field simulation */\n        .stars {\n            background-image: \n                radial-gradient(1px 1px at 20px 30px, #eee, rgba(0,0,0,0)),\n                radial-gradient(1px 1px at 40px 70px, #fff, rgba(0,0,0,0)),\n                radial-gradient(1px 1px at 50px 160px, #ddd, rgba(0,0,0,0)),\n                radial-gradient(1px 1px at 90px 40px, #fff, rgba(0,0,0,0)),\n                radial-gradient(1px 1px at 130px 80px, #fff, rgba(0,0,0,0));\n            background-repeat: repeat;\n            background-size: 200px 200px;\n        }\n\n        /* Scanline effect */\n        .scanlines {\n            background: linear-gradient(\n                to bottom,\n                rgba(255,255,255,0),\n                rgba(255,255,255,0) 50%,\n                rgba(0,0,0,0.2) 50%,\n                rgba(0,0,0,0.2)\n            );\n            background-size: 100% 4px; \n        }\n    "
                }}
            />
            <div className="bg-background-dark text-white font-display overflow-hidden h-screen w-full relative selection:bg-primary selection:text-black">
                {/* Background Layers */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-30 stars" />
                <div className="absolute inset-0 z-0 pointer-events-none scanlines opacity-10" />
                {/* Ambient Glow from bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none z-0" />
                {/* HUD Header */}
                <header className="relative z-50 px-6 py-5 flex items-center justify-between w-full max-w-7xl mx-auto">
                    {/* Stats Pill */}
                    <div className="flex items-center gap-3 bg-surface-dark/80 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-5 py-2 shadow-lg">
                        <div className="flex items-center justify-center size-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30">
                            <span className="material-symbols-outlined text-primary text-[20px]">
                                local_fire_department
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider leading-tight">
                                Streak
                            </span>
                            <span className="text-base font-bold text-white leading-tight">
                                12 Days
                            </span>
                        </div>
                    </div>
                    {/* Center Objective */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-8 hidden md:flex flex-col items-center">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="size-1.5 bg-primary rounded-full animate-pulse" />
                            <h2 className="text-primary/80 tracking-[0.25em] text-xs font-bold uppercase">
                                System Online
                            </h2>
                            <div className="size-1.5 bg-primary rounded-full animate-pulse" />
                        </div>
                        <p className="text-white/60 text-sm tracking-wide">
                            Scanning Sector 07...
                        </p>
                    </div>
                    {/* Controls/Menu */}
                    <div className="flex gap-3">
                        <button className="flex items-center justify-center size-12 rounded-full bg-surface-dark/80 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 hover:border-white/30 transition-all group">
                            <span className="material-symbols-outlined group-hover:rotate-90 transition-transform duration-500">
                                settings
                            </span>
                        </button>
                        <button className="flex items-center justify-center size-12 rounded-full bg-surface-dark/80 backdrop-blur-md border border-white/10 text-white hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 transition-all">
                            <span className="material-symbols-outlined">
                                power_settings_new
                            </span>
                        </button>
                    </div>
                </header>
                {/* Main Game Arena */}
                <main className="absolute inset-0 z-10 w-full h-full flex items-center justify-center pointer-events-none">
                    {/* The Capture Beam */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex justify-center items-end pointer-events-none">
                        {/* Beam Core */}
                        <div className="w-[2px] bg-white h-[60vh] opacity-80 blur-[1px]" />
                        {/* Beam Glow Cone */}
                        <div className="absolute bottom-0 w-[400px] h-[70vh] bg-gradient-to-t from-primary/20 via-glow-purple/10 to-transparent blur-2xl animate-beam-pulse rounded-t-full" />
                        {/* Inner energetic beam */}
                        <div className="absolute bottom-0 w-[80px] h-[50vh] bg-gradient-to-t from-primary/30 to-transparent blur-md" />
                    </div>
                    {/* Floating Orbs Container (Simulated physics) */}
                    <div className="relative w-full max-w-6xl h-full mx-auto pointer-events-auto">
                        {/* Legendary Orb (Top Left) */}
                        <div className="absolute top-[15%] left-[15%] animate-float-1 cursor-pointer group">
                            <div className="relative size-28 rounded-full border-2 border-electric-blue shadow-[0_0_30px_#00C0FF] bg-black/50 backdrop-blur-sm overflow-hidden transition-transform duration-300 group-hover:scale-110">
                                <div className="absolute inset-0 bg-electric-blue/20 animate-pulse" />
                                <img
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                    data-alt="Portrait of a young woman with neon lighting"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsN2N78RbXLSh7pneOjbPmzaO-e19epOj9iH90cTXaBSlmorQEWMprKXNHxL2m5h1q3OB3fAWjWbIFdhjp-qf1R64ui6NeEa5tBhmYmZlROsNSQhZTVkiU4CmXx-uPNPHUXxFbQSKAjMpsGOAukbF0TG10ExnQQ3jH8-Fsnb7vuBlsn0eZ6H4LsJcMDVAc7EbYBKpLM6D5z_0KzT0jcUc8LwWfp3BEys9uS0gOgcm9yZ7RtX0fqHhfPbRrWJAz0iwgXBaxJmumXDI"
                                />
                            </div>
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-electric-blue text-xs font-bold tracking-widest uppercase bg-black/80 px-2 py-1 rounded border border-electric-blue/30">
                                    Legendary Match
                                </span>
                            </div>
                        </div>
                        {/* Standard Orb 1 (Right Mid) */}
                        <div className="absolute top-[35%] right-[20%] animate-float-2 cursor-pointer group z-20">
                            <div className="relative size-20 rounded-full border border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.2)] bg-black/50 backdrop-blur-sm overflow-hidden transition-transform duration-300 group-hover:scale-110">
                                <img
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    data-alt="Portrait of a man looking focused"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkhqJ7_aRRDtdLo0vSKCG3-ecphwGNUKiAOVDcDIjFvY5RPHoDSFlT7xk1P0uLCnEZgcvdbIC9HN4RAh2hONirrCOjWVI3sSLT3sGo9a2dlMgDkc2VdYS8MRyO8aP9chMmxpJzRiBD2-CI4n6QN6ItlGjk-n1DtWmBTKgkzc_cLnqtD8RwHLVYLwdecVBqSr8_a_cDOKcvHjS_G4kZ_BEIV26URR0U7KcYUR6dbcr_wOmMavqar6rUurjs75WWdfFnrbJbZwrhr3k"
                                />
                            </div>
                        </div>
                        {/* Standard Orb 2 (Left Bottom) */}
                        <div className="absolute bottom-[30%] left-[25%] animate-float-3 cursor-pointer group">
                            <div className="relative size-16 rounded-full border border-white/30 shadow-[0_0_10px_rgba(255,255,255,0.1)] bg-black/50 backdrop-blur-sm overflow-hidden transition-transform duration-300 group-hover:scale-110">
                                <img
                                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                                    data-alt="Smiling man portrait"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDINb8X3PPt1FUxMRpo09cAWPLpIGlKxNIdyqVHiQZhFrCz6v-7RZsC8m8v1Yj4dRoe7tajVX95q_a1fL-kt5Q4JL5NY6TgNl_XNUBlq9oY9RVUNydxRKt48xlTDReTHVy6ds7-gXzzqa1FE4HxOoERSMc2qzLZADkLqWgXXN_Pp6myaWL6KHIcTo1cU1N2WHoetYLfcNiZTO3w2C_3rgHz7ZnpPyazDvjIWIpMelcBfjcxTgij213yVNMMKGOhbK1gxRqGQ6UF7EE"
                                />
                            </div>
                        </div>
                        {/* Standard Orb 3 (Top Center-ish) */}
                        <div className="absolute top-[20%] left-[55%] animate-float-1 delay-700 cursor-pointer group">
                            <div className="relative size-14 rounded-full border border-white/30 shadow-[0_0_10px_rgba(255,255,255,0.1)] bg-black/50 backdrop-blur-sm overflow-hidden transition-transform duration-300 group-hover:scale-110">
                                <img
                                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                                    data-alt="Woman profile picture"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrLP3T4ckSL075TRiTLdgkEN214Ki7OjMKYipG4eadd76m9XlHabKuy41SriGnBXmyo08ujWyzmCZ1gJlghfpK7QYNp_9Fyf4NEYpJoyluTDIlr6Jc-pqPRsZdNbHCZk66K9AnYQnKxnlQuKB_OiAB4vhaVQ-snGgiE6gmtXwHUx2NbznqSJEfadMm5LE1jn-_gcMJzon4toEsnQekObCcmDBX-ELoCCws_ho0T9gfcyWwu81F62hAv_PSJoTOe873JvB8aYICTu0"
                                />
                            </div>
                        </div>
                        {/* Captured Orb (Being pulled into beam) */}
                        <div className="absolute bottom-[25%] left-1/2 -translate-x-1/2 animate-pulse cursor-pointer group z-30">
                            <div className="relative size-24 rounded-full border-2 border-primary shadow-[0_0_40px_#00ff80] bg-black/50 backdrop-blur-md overflow-hidden transform scale-110">
                                <div className="absolute inset-0 bg-primary/10" />
                                <img
                                    className="w-full h-full object-cover opacity-100"
                                    data-alt="Man with glasses looking at camera"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWCalAbm-E6tc-4uYWIjCs47lqZbGKBOtNd6n3vyJbTIBhO9dFK1NOSwXSRdbVYGak_FwEWhnKsCyRKQSzmWONrVSZwPqmdKydQbbg74qZid3mzdbhjj4fvwrXkv_RBrQaVevd6JlXuTUvufzWLC5mnBdXJU14N0c4FvcintB0jpgo8rAMzVnInMlHaynKDnk7o2fZlfTgtWKCJXWKkfeOGHED5nZ7raIEaLUh9hs5f9OldtccKgKsjmOxVk4H3s0JVgKb98QItKY"
                                />
                                {/* Scanlines overlay specific to captured target */}
                                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSIxIiBmaWxsPSJyZ2JhKDAsIDI1NSwgMTI4LCAwLjIpIi8+Cjwvc3ZnPg==')] opacity-50" />
                            </div>
                            {/* Connection Line */}
                            <div className="absolute top-full left-1/2 w-[1px] h-20 bg-gradient-to-b from-primary to-transparent -translate-x-1/2" />
                        </div>
                        {/* Match Found Modal (Floating near captured orb) */}
                        <div className="absolute bottom-[38%] left-1/2 translate-x-16 w-72 bg-surface-dark/95 border border-white/20 rounded-xl p-5 shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-xl animate-float-1 z-40 flex flex-col gap-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-white font-bold text-lg leading-none">
                                        TARGET LOCKED
                                    </h3>
                                    <p className="text-primary text-xs uppercase tracking-wider font-medium mt-1">
                                        98% Compatibility
                                    </p>
                                </div>
                                <div className="size-2 bg-primary rounded-full shadow-[0_0_10px_#00ff80] animate-pulse" />
                            </div>
                            <div className="h-px w-full bg-white/10" />
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-400 text-xs uppercase">Objective</p>
                                <p className="text-white text-sm font-medium">
                                    Drafting Q3 Marketing Report
                                </p>
                            </div>
                            <div className="flex gap-2 mt-2">
                                <button
                                    onClick={handleSyncUp}
                                    className="flex-1 bg-primary text-black font-bold text-sm py-2.5 rounded-lg shadow-[0_0_15px_rgba(0,255,128,0.4)] hover:shadow-[0_0_25px_rgba(0,255,128,0.6)] hover:bg-[#33ff99] transition-all uppercase tracking-wide"
                                >
                                    Sync Up
                                </button>
                                <button className="p-2.5 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors">
                                    <span className="material-symbols-outlined text-sm">
                                        close
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
                {/* Bottom Controls Area */}
                <footer className="absolute bottom-0 left-0 w-full z-50 pt-10 pb-8 px-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                    <div className="max-w-xl mx-auto flex flex-col items-center gap-2">
                        {/* Dynamic Status Text */}
                        <div className="text-center mb-2">
                            <p className="text-primary font-bold text-sm tracking-[0.2em] uppercase animate-pulse">
                                Beam Active
                            </p>
                        </div>
                        {/* Custom Slider Control */}
                        <div className="w-full relative group">
                            {/* Background track */}
                            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
                                {/* Progress / Beam level */}
                                <div className="h-full w-[65%] bg-gradient-to-r from-transparent via-primary to-primary shadow-[0_0_10px_#00ff80]" />
                            </div>
                            {/* Thumb / Handle */}
                            <div className="absolute top-1/2 left-[65%] -translate-y-1/2 -translate-x-1/2 size-8 bg-black border-2 border-primary rounded-full shadow-[0_0_15px_#00ff80] flex items-center justify-center cursor-ew-resize hover:scale-110 transition-transform">
                                <div className="size-2 bg-primary rounded-full" />
                            </div>
                            {/* Ticks */}
                            <div className="flex justify-between mt-2 px-1">
                                <span className="w-px h-1.5 bg-white/20" />
                                <span className="w-px h-1.5 bg-white/20" />
                                <span className="w-px h-1.5 bg-white/20" />
                                <span className="w-px h-1.5 bg-white/20" />
                                <span className="w-px h-1.5 bg-white/20" />
                            </div>
                        </div>
                        <p className="text-white/40 text-[10px] uppercase tracking-widest mt-2">
                            Hold and Drag to Intensify Capture
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}