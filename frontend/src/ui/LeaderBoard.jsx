import React from 'react';

export default function LeaderBoard() {
    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Focus Leaderboard | Ascended Minds</title>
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
                        "\n        body {\n            font-family: 'Space Grotesk', sans-serif;\n            background-color: #030303;\n            color: white;\n            overflow-x: hidden;\n        }\n        .glass-panel {\n            background: rgba(255, 255, 255, 0.03);\n            backdrop-filter: blur(10px);\n            border: 1px solid rgba(255, 255, 255, 0.05);\n        }\n        .glass-panel:hover {\n            background: rgba(255, 255, 255, 0.05);\n            border-color: rgba(255, 255, 255, 0.1);\n        }\n        .gold-glow {\n            filter: drop-shadow(0 0 15px rgba(255, 215, 0, 0.5));\n        }\n        .silver-glow {\n            filter: drop-shadow(0 0 15px rgba(192, 192, 192, 0.4));\n        }\n        .bronze-glow {\n            filter: drop-shadow(0 0 15px rgba(205, 127, 50, 0.4));\n        }\n        .animate-float {\n            animation: float 6s ease-in-out infinite;\n        }\n        /* Custom Grid Background */\n        .bg-grid {\n            background-size: 50px 50px;\n            background-image: linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),\n                              linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);\n            mask-image: radial-gradient(circle at center, black 40%, transparent 100%);\n        }\n        .beam-primary {\n            background: conic-gradient(from 180deg at 50% 50%, rgba(255, 215, 0, 0) 0deg, rgba(255, 215, 0, 0.2) 160deg, rgba(255, 215, 0, 0) 360deg);\n            transform: rotate(0deg);\n        }\n        .beam-secondary {\n            background: conic-gradient(from 180deg at 50% 50%, rgba(192, 192, 192, 0) 0deg, rgba(192, 192, 192, 0.2) 160deg, rgba(192, 192, 192, 0) 360deg);\n        }\n    "
                }}
            />
            <div className="fixed inset-0 bg-grid -z-10" />
            <div className="min-h-screen flex flex-col items-center relative">
                <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 bg-black/50 backdrop-blur-md border-b border-white/5">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-white/80">
                            arrow_back
                        </span>
                        <span className="text-sm font-bold tracking-widest uppercase text-white/50">
                            Dashboard
                        </span>
                    </div>
                    <h1 className="text-lg font-bold tracking-[0.2em] uppercase">
                        Global Rankings
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-white/50">Week 42</span>
                        <div className="size-8 rounded-full bg-white/10" />
                    </div>
                </nav>
                <main className="w-full max-w-5xl px-4 pt-28">
                    {/* Header Controls */}
                    <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
                                Top Focus Guardians
                            </h2>
                            <p className="text-white/40 text-sm max-w-md leading-relaxed">
                                Elite performers maintaining high-focus states. Rankings update
                                every 15 minutes based on verified deep work sessions.
                            </p>
                        </div>
                        <div className="flex bg-white/5 p-1 rounded-lg border border-white/5">
                            <button className="px-6 py-2 rounded-md text-sm font-bold bg-white/10 text-white shadow-lg transition-all">
                                Weekly
                            </button>
                            <button className="px-6 py-2 rounded-md text-sm font-bold text-white/40 hover:text-white transition-all">
                                Monthly
                            </button>
                            <button className="px-6 py-2 rounded-md text-sm font-bold text-white/40 hover:text-white transition-all">
                                All Time
                            </button>
                        </div>
                    </header>
                    {/* Top 3 Podium */}
                    <section className="mb-16 relative">
                        {/* Glow Behind */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-primary/20 blur-[100px] -z-10 rounded-full" />
                        <div className="flex justify-center items-end gap-4 md:gap-8 pb-8">
                            {/* Rank 2 */}
                            <div className="relative group w-28 md:w-40 flex flex-col items-center">
                                <div className="absolute bottom-0 w-full h-64 beam-secondary -z-10 rounded-t-full opacity-40" />
                                <div className="relative mb-4 animate-float" style={{ animationDelay: "1s" }}>
                                    <span className="absolute -top-3 -right-3 size-8 bg-surface-dark border border-secondary text-secondary rounded-full flex items-center justify-center font-bold shadow-glow-secondary z-20">
                                        2
                                    </span>
                                    <div className="size-20 md:size-24 rounded-full p-1 bg-gradient-to-b from-secondary to-transparent">
                                        <div
                                            className="w-full h-full rounded-full bg-cover bg-center border-2 border-black"
                                            data-alt="Rank 2 Avatar"
                                            style={{
                                                backgroundImage:
                                                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB15E3vkdHYQpL4hws9UBJFh6lP9mmimoNCJX93CZhNdrXltuVPsJ1BN8D9hhbhOClPqPOvRHP3NgQhQEcjejaGpfdE9AokW5ylNJQet9oGMa8jps7MtHmCZ4-TpPvGJNQD3UQqdRjflJHZUOQH6TN48cut5yxs7Mn062EJ4kM909Y7kv6eLI52AiiwrXBYgEisP4M1WLEXE7IYgUpQuu_lui1G9v83ftGeHMKg2eQQEan4MjPWLgaVDkMkjRZkg86p40YroHIMQ4Y")'
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-white font-bold text-lg leading-tight truncate w-full">
                                        CodeWiz
                                    </p>
                                    <p className="text-secondary text-sm font-medium">115h</p>
                                </div>
                                <div className="h-32 w-full bg-gradient-to-t from-secondary/20 to-transparent mt-4 rounded-t-lg border-t border-secondary/50" />
                            </div>
                            {/* Rank 1 */}
                            <div className="relative group w-32 md:w-48 flex flex-col items-center z-10">
                                <div className="absolute -top-20 text-4xl animate-bounce">
                                    👑
                                </div>
                                <div className="relative mb-6 animate-float">
                                    <span className="absolute -top-4 -right-4 size-10 bg-surface-dark border border-primary text-black bg-primary rounded-full flex items-center justify-center font-bold shadow-[0_0_20px_rgba(255,215,0,0.6)] z-20 text-lg">
                                        1
                                    </span>
                                    <div className="size-28 md:size-32 rounded-full p-1 bg-gradient-to-b from-primary to-transparent gold-glow">
                                        <div
                                            className="w-full h-full rounded-full bg-cover bg-center border-4 border-black"
                                            data-alt="Rank 1 Avatar"
                                            style={{
                                                backgroundImage:
                                                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA6H6ce5r_GWleJKdGpQDlGiqHq88wIHow522J_cQqmG5X_FuXY9K1aCftfhtJyKCTW7moMK8dyjw8PmWRBT3ZzNeazt_Bmp8XsQTQ5wKBFhh8NbuIYpMjOMeYQEeSsLaOLegSD6Y3zaHmkIMex9ZV2XlsWSw3HMHBp62Cde0Xvy1DPnJDr6IQNz6w0BCPAtCnSnkgrvWH45pfxcSp7Tz04IdrXV1MXSvUeZOglaz-S85GkSOu1FHyykfmLxxHw3qmSAVDslfysbpg")'
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="text-center mb-2">
                                    <p className="text-white font-bold text-2xl leading-tight truncate w-full gold-glow">
                                        Agent Zero
                                    </p>
                                    <p className="text-primary text-lg font-bold">128h 45m</p>
                                </div>
                                <div className="h-44 w-full bg-gradient-to-t from-primary/30 to-transparent rounded-t-xl border-t border-primary/50 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-primary/20 animate-pulse" />
                                </div>
                            </div>
                            {/* Rank 3 */}
                            <div className="relative group w-28 md:w-40 flex flex-col items-center">
                                <div className="relative mb-4 animate-float" style={{ animationDelay: "2s" }}>
                                    <span className="absolute -top-3 -right-3 size-8 bg-surface-dark border border-bronze text-bronze rounded-full flex items-center justify-center font-bold shadow-glow-bronze z-20">
                                        3
                                    </span>
                                    <div className="size-20 md:size-24 rounded-full p-1 bg-gradient-to-b from-bronze to-transparent">
                                        <div
                                            className="w-full h-full rounded-full bg-cover bg-center border-2 border-black"
                                            data-alt="Rank 3 Avatar"
                                            style={{
                                                backgroundImage:
                                                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjHRaPIqfh0xoWXpnpzrs3sB-nynm1ZgKHMIUf4UC1ONSqbhR7C7KBFc61Nzq9ALuE-Ur_4COwrHR4qT1W7917JA6FEn_B-1hhH-86VtOBaorr27WHb-zr0W-OzWxiHZechXjBBRitHFXGJhV-qoOfgR3HQnwLgg3nc6RSLRJ5u7sGqqxZ2bS3VNaGGgxVC3ulP6A7UpWfsEJ4z8hxeWaL4Qa7bvtUryv7nqKqjN9bZnJIzCsJ16f7h77A1oWNgJKLH3xOpWGmmWc")'
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="text-white font-bold text-lg leading-tight truncate w-full">
                                        FocusNinja
                                    </p>
                                    <p className="text-bronze text-sm font-medium">108h</p>
                                </div>
                                <div className="h-24 w-full bg-gradient-to-t from-bronze/20 to-transparent mt-4 rounded-t-lg border-t border-bronze/50" />
                            </div>
                        </div>
                    </section>
                    {/* The Rest of the List */}
                    <section className="flex flex-col gap-3 pb-32">
                        <div className="hidden md:grid grid-cols-12 px-6 py-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                            <div className="col-span-1">Rank</div>
                            <div className="col-span-5">Guardian</div>
                            <div className="col-span-2 text-center">Trend</div>
                            <div className="col-span-2 text-right">Score</div>
                            <div className="col-span-2 text-right">Streak</div>
                        </div>
                        {/* List Item 4 */}
                        <div className="glass-panel rounded-xl p-4 grid grid-cols-12 items-center gap-4 transition-transform hover:scale-[1.01]">
                            <div className="col-span-2 md:col-span-1 text-gray-400 font-bold text-lg">
                                04
                            </div>
                            <div className="col-span-7 md:col-span-5 flex items-center gap-4">
                                <div className="size-10 rounded-full bg-gray-800 shrink-0 overflow-hidden">
                                    <div
                                        className="w-full h-full bg-cover bg-center"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuByldcEqL8tcEx-onpHEBcRFpWFePqnGmXTg5DQLBmRj3g2W9V67A9MhMYXU4cRg7TJBBVhyT7Sk8L-wkvQRDK8AYcuqtE78IA8qwQcUXEV-lCjMOVZsQAzB3vo8BZTD5GzQSGQYP8mUFG1jARwCBfhsbFNlUOAYj62y9JRvCUrlWvbmVHvBb9107YWCT4cUZGAJJJLJ9AOIOTYz3UEum52AfwIy699pMlRShuUWl82ZYmZLDPVpkPADJIq_1gYmU633WByol9zt7Q")'
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-white">PixelMage</span>
                                    <span className="text-xs text-gray-500 md:hidden">102h Focus</span>
                                </div>
                            </div>
                            <div className="col-span-3 md:col-span-2 flex justify-center">
                                <span className="text-green-500 text-xs font-bold flex items-center bg-green-500/10 px-2 py-1 rounded">
                                    <span className="material-symbols-outlined text-sm">
                                        trending_up
                                    </span>
                                    2%
                                </span>
                            </div>
                            <div className="hidden md:block col-span-2 text-right text-white font-mono font-bold">
                                102h
                            </div>
                            <div className="hidden md:block col-span-2 text-right">
                                <span className="text-orange-500 font-bold flex items-center justify-end gap-1">
                                    <span className="material-symbols-outlined text-sm">
                                        local_fire_department
                                    </span>
                                    8
                                </span>
                            </div>
                        </div>
                        {/* List Item 5 */}
                        <div className="glass-panel rounded-xl p-4 grid grid-cols-12 items-center gap-4 transition-transform hover:scale-[1.01]">
                            <div className="col-span-2 md:col-span-1 text-gray-400 font-bold text-lg">
                                05
                            </div>
                            <div className="col-span-7 md:col-span-5 flex items-center gap-4">
                                <div className="size-10 rounded-full bg-gray-800 shrink-0 overflow-hidden">
                                    <div
                                        className="w-full h-full bg-cover bg-center"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA7-MKGxztojAxuVyGRuxl2MEBxsuaTIvj5D1r85Xp15hJFuP1VnpsT787OBnP8VpWC56E-wanKBET9t6bOKXay47RZfOtSbJRSP5Tp5EHgT6sj0lwzsiq4rTUlDjWwuGQJfbuCqXtsD70Wnzy1FEOykcUL86GyeqqiDKp2Ih1DE4t55xFEWDlVbzsr_3JdQVPAVaShpq5cH9mwBncTyM2WhmQzhWiHg2DFO8xSUkN6EqDLWnKa7qSG9YpQdIGzz-tsJTXOXAdm9GE")'
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-white">NeuroNav</span>
                                    <span className="text-xs text-gray-500 md:hidden">98h Focus</span>
                                </div>
                            </div>
                            <div className="col-span-3 md:col-span-2 flex justify-center">
                                <span className="text-gray-500 text-xs font-bold flex items-center px-2 py-1 rounded">
                                    -
                                </span>
                            </div>
                            <div className="hidden md:block col-span-2 text-right text-white font-mono font-bold">
                                98.2h
                            </div>
                            <div className="hidden md:block col-span-2 text-right">
                                <span className="text-gray-600 font-bold flex items-center justify-end gap-1">
                                    <span className="material-symbols-outlined text-sm">
                                        local_fire_department
                                    </span>
                                    0
                                </span>
                            </div>
                        </div>
                        {/* List Item 6 */}
                        <div className="glass-panel rounded-xl p-4 grid grid-cols-12 items-center gap-4 transition-transform hover:scale-[1.01]">
                            <div className="col-span-2 md:col-span-1 text-gray-400 font-bold text-lg">
                                06
                            </div>
                            <div className="col-span-7 md:col-span-5 flex items-center gap-4">
                                <div className="size-10 rounded-full bg-gray-800 shrink-0 overflow-hidden">
                                    <div
                                        className="w-full h-full bg-cover bg-center"
                                        style={{
                                            backgroundImage:
                                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCTB9XFa2fJKx9ezW3I2DwbsCUkfIwyyMooMBAXy5fxTRVTBhhh9NXRC1rKjnJNvR0etKEDD4nI8-UZ5c96HdtTD6ZgfLS9V3QczzIpUukkGHiVLWj8LkloUZPAm-zwE4qgGxVGSjj1X2JSdAepTD79DbShnIcimZO4JtHV7GIQrb7ux9V-wUnobnXMod8hdRt6roAzjdXLpvxc4r9j-DgqulInjEQcOxVVVTZybgy0t71aBuJCvT9jEpIy_QHbrw4ljYiYlKxRsHk")'
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-white">FlowState</span>
                                    <span className="text-xs text-gray-500 md:hidden">85h Focus</span>
                                </div>
                            </div>
                            <div className="col-span-3 md:col-span-2 flex justify-center">
                                <span className="text-red-500 text-xs font-bold flex items-center bg-red-500/10 px-2 py-1 rounded">
                                    <span className="material-symbols-outlined text-sm">
                                        trending_down
                                    </span>
                                    1%
                                </span>
                            </div>
                            <div className="hidden md:block col-span-2 text-right text-white font-mono font-bold">
                                85.1h
                            </div>
                            <div className="hidden md:block col-span-2 text-right">
                                <span className="text-orange-500 font-bold flex items-center justify-end gap-1">
                                    <span className="material-symbols-outlined text-sm">
                                        local_fire_department
                                    </span>
                                    3
                                </span>
                            </div>
                        </div>
                    </section>
                </main>
                {/* Sticky Footer Self */}
                <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-primary/20 p-4">
                    <div className="max-w-5xl mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="text-xl font-bold text-white w-8 text-center">42</span>
                            <div className="size-12 rounded-full border border-primary p-0.5">
                                <div
                                    className="w-full h-full rounded-full bg-cover bg-center"
                                    style={{
                                        backgroundImage:
                                            'url("https://visually.io/images/examples/avatar-01.jpg")'
                                    }}
                                />
                            </div>
                            <div>
                                <p className="text-white font-bold">You</p>
                                <p className="text-xs text-primary">Top 12%</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-white font-mono font-bold text-lg">45.2h</p>
                            <p className="text-xs text-gray-500">Weekly Total</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
