import React from 'react';

export default function AvatarCustomization() {
    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>3D Avatar Studio: Pitch Black Mode</title>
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
                        "::-webkit-scrollbar {\n            width: 6px;\n        }\n        ::-webkit-scrollbar-track {\n            background: #000000;\n        }\n        ::-webkit-scrollbar-thumb {\n            background: #333;\n            border-radius: 3px;\n        }\n        ::-webkit-scrollbar-thumb:hover {\n            background: #d900ff;\n        }\n        .glow-text {\n            text-shadow: 0 0 10px rgba(217, 0, 255, 0.5);\n        }\n        .glow-border {\n            box-shadow: 0 0 15px rgba(217, 0, 255, 0.3);\n        }\n        .electric-glow {\n            text-shadow: 0 0 10px rgba(0, 224, 255, 0.6);\n        }\n    "
                }}
            />
            <header className="flex items-center justify-between whitespace-nowrap border-b border-border-dark bg-panel-dark px-6 py-3 shrink-0 z-20">
                <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center size-8 bg-primary/20 rounded text-primary">
                        <span className="material-symbols-outlined">view_in_ar</span>
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-white text-lg font-bold leading-tight tracking-wider uppercase">
                            Mirror<span className="text-primary">.OS</span>
                        </h2>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                            <span>Dashboard</span>
                            <span className="text-[10px]">&gt;</span>
                            <span className="text-primary">Avatar Studio</span>
                        </div>
                    </div>
                </div>
                <div className="hidden md:flex flex-col w-1/3 gap-1">
                    <div className="flex justify-between text-xs font-medium text-gray-400">
                        <span>LVL 42</span>
                        <span>XP 8,450 / 10,000</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden border border-white/5">
                        <div className="h-full bg-gradient-to-r from-primary to-electric-blue w-[84%] shadow-[0_0_10px_#d900ff]" />
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                        <button className="flex items-center justify-center rounded-lg size-10 hover:bg-white/5 transition-colors text-gray-400 hover:text-white">
                            <span className="material-symbols-outlined">settings</span>
                        </button>
                        <button className="flex items-center justify-center rounded-lg size-10 hover:bg-white/5 transition-colors text-gray-400 hover:text-white relative">
                            <span className="material-symbols-outlined">notifications</span>
                            <div className="absolute top-2 right-2 size-2 bg-primary rounded-full animate-pulse" />
                        </button>
                    </div>
                    <div
                        className="size-10 rounded-full bg-black border border-gray-700 bg-center bg-cover"
                        data-alt="User profile picture abstract pixel art"
                        style={{
                            backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWvr-yrBSxWmNr73xssb1bjFhTdbIxpJ9e1QURbGjGrzcb22ZF4U-C9aZly6nEEzKFsNZATytDmWIrycDWCgv1if0DH8Bt6JPUWKrJVIh2zijU1xuShvB67-WFQTnlPrUt40PBsd2ob8AWfHCEZXkMyjZ7bT695s2i5Z4QOwgQZ7MK8ow0-SJJ_aQ6WYioT0zrROoUTFH6Jw8IMVUutLz-GT70pPCI7DvFzAu4IJK7YfOUoMNs71XA2NeLgdSFZFZzZMKnsLyLMMU")'
                        }}
                    />
                </div>
            </header>
            <main className="flex flex-1 overflow-hidden relative">
                <aside className="w-80 flex flex-col border-r border-border-dark bg-panel-dark z-10 shadow-2xl shrink-0">
                    <div className="px-4 pt-4 border-b border-border-dark">
                        <div className="flex w-full gap-6">
                            <button className="flex-1 pb-3 border-b-2 border-primary text-white text-sm font-bold tracking-wide uppercase glow-text">
                                Base
                            </button>
                            <button className="flex-1 pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-300 transition-colors text-sm font-bold tracking-wide uppercase">
                                Gear
                            </button>
                            <button className="flex-1 pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-300 transition-colors text-sm font-bold tracking-wide uppercase">
                                FX
                            </button>
                        </div>
                    </div>
                    <div className="px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
                        <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs font-medium text-white whitespace-nowrap transition-colors">
                            All
                        </button>
                        <button className="px-3 py-1 bg-transparent hover:bg-white/5 border border-white/10 rounded text-xs font-medium text-gray-400 whitespace-nowrap transition-colors">
                            Skin
                        </button>
                        <button className="px-3 py-1 bg-transparent hover:bg-white/5 border border-white/10 rounded text-xs font-medium text-gray-400 whitespace-nowrap transition-colors">
                            Hair
                        </button>
                        <button className="px-3 py-1 bg-transparent hover:bg-white/5 border border-white/10 rounded text-xs font-medium text-gray-400 whitespace-nowrap transition-colors">
                            Implants
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="group cursor-pointer relative bg-black border border-primary rounded-lg overflow-hidden transition-all duration-300 shadow-[0_0_15px_rgba(217,0,255,0.2)]">
                                <div className="absolute top-2 right-2 text-primary">
                                    <span className="material-symbols-outlined text-[16px]">
                                        check_circle
                                    </span>
                                </div>
                                <div
                                    className="aspect-square w-full bg-cover bg-center opacity-80 group-hover:opacity-100 transition-opacity"
                                    data-alt="Neon Cyberpunk Jacket preview"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAefTM9AWROqRz1nMmFdstJRPvg0nRqAn521WeC3TPXOAgER72t_WU_MDhMOnSQe_TAtjCguhj72_J9yo_wxsq8E-yi83CbmuBP7zqL_yDDPG94nasMtnjqRAYqbj-MEIW7hU2ouFjP_iyBO4vDscIMQ_FNRfBEDdpxL4KI_Muz57IIoVGaExxsHDWojNfo3pAYnMJ4knA4nhB23sI-VD0yEMXuWHYjGh1-bkOdj27WnEY7je2rieY4-MG5YC-TBxnsPfK_t3TO338")'
                                    }}
                                />
                                <div className="p-2 bg-gradient-to-t from-primary/20 to-transparent absolute bottom-0 w-full">
                                    <p className="text-white text-xs font-bold truncate">
                                        Neon Jacket
                                    </p>
                                    <p className="text-[10px] text-primary uppercase tracking-widest">
                                        Rare
                                    </p>
                                </div>
                            </div>
                            <div className="group cursor-pointer relative bg-black border border-border-dark hover:border-white/30 rounded-lg overflow-hidden transition-all duration-200">
                                <div
                                    className="aspect-square w-full bg-cover bg-center opacity-60 group-hover:opacity-100 transition-opacity"
                                    data-alt="Cyber Visor preview"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjHRaPIqfh0xoWXpnpzrs3sB-nynm1ZgKHMIUf4UC1ONSqbhR7C7KBFc61Nzq9ALuE-Ur_4COwrHR4qT1W7917JA6FEn_B-1hhH-86VtOBaorr27WHb-zr0W-OzWxiHZechXjBBRitHFXGJhV-qoOfgR3HQnwLgg3nc6RSLRJ5u7sGqqxZ2bS3VNaGGgxVC3ulP6A7UpWfsEJ4z8hxeWaL4Qa7bvtUryv7nqKqjN9bZnJIzCsJ16f7h77A1oWNgJKLH3xOpWGmmWc")'
                                    }}
                                />
                                <div className="p-2 absolute bottom-0 w-full">
                                    <p className="text-gray-300 group-hover:text-white text-xs font-medium truncate">
                                        Cyber Visor
                                    </p>
                                </div>
                            </div>
                            <div className="group cursor-pointer relative bg-black border border-border-dark hover:border-white/30 rounded-lg overflow-hidden transition-all duration-200">
                                <div
                                    className="aspect-square w-full bg-cover bg-center opacity-60 group-hover:opacity-100 transition-opacity"
                                    data-alt="Tactical Vest preview"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB15E3vkdHYQpL4hws9UBJFh6lP9mmimoNCJX93CZhNdrXltuVPsJ1BN8D9hhbhOClPqPOvRHP3NgQhQEcjejaGpfdE9AokW5ylNJQet9oGMa8jps7MtHmCZ4-TpPvGJNQD3UQqdRjflJHZUOQH6TN48cut5yxs7Mn062EJ4kM909Y7kv6eLI52AiiwrXBYgEisP4M1WLEXE7IYgUpQuu_lui1G9v83ftGeHMKg2eQQEan4MjPWLgaVDkMkjRZkg86p40YroHIMQ4Y")'
                                    }}
                                />
                                <div className="p-2 absolute bottom-0 w-full">
                                    <p className="text-gray-300 group-hover:text-white text-xs font-medium truncate">
                                        Tactical Vest
                                    </p>
                                </div>
                            </div>
                            <div className="group cursor-pointer relative bg-black border border-border-dark hover:border-white/30 rounded-lg overflow-hidden transition-all duration-200">
                                <div
                                    className="aspect-square w-full bg-cover bg-center opacity-60 group-hover:opacity-100 transition-opacity"
                                    data-alt="Holo Gauntlets preview"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuByldcEqL8tcEx-onpHEBcRFpWFePqnGmXTg5DQLBmRj3g2W9V67A9MhMYXU4cRg7TJBBVhyT7Sk8L-wkvQRDK8AYcuqtE78IA8qwQcUXEV-lCjMOVZsQAzB3vo8BZTD5GzQSGQYP8mUFG1jARwCBfhsbFNlUOAYj62y9JRvCUrlWvbmVHvBb9107YWCT4cUZGAJJJLJ9AOIOTYz3UEum52AfwIy699pMlRShuUWl82ZYmZLDPVpkPADJIq_1gYmU633WByol9zt7Q")'
                                    }}
                                />
                                <div className="p-2 absolute bottom-0 w-full">
                                    <p className="text-gray-300 group-hover:text-white text-xs font-medium truncate">
                                        Holo-Gauntlets
                                    </p>
                                </div>
                            </div>
                            <div className="group relative bg-black/50 border border-border-dark rounded-lg overflow-hidden opacity-50">
                                <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
                                    <span className="material-symbols-outlined text-gray-500">
                                        lock
                                    </span>
                                </div>
                                <div
                                    className="aspect-square w-full bg-cover bg-center"
                                    data-alt="Locked item preview"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA7-MKGxztojAxuVyGRuxl2MEBxsuaTIvj5D1r85Xp15hJFuP1VnpsT787OBnP8VpWC56E-wanKBET9t6bOKXay47RZfOtSbJRSP5Tp5EHgT6sj0lwzsiq4rTUlDjWwuGQJfbuCqXtsD70Wnzy1FEOykcUL86GyeqqiDKp2Ih1DE4t55xFEWDlVbzsr_3JdQVPAVaShpq5cH9mwBncTyM2WhmQzhWiHg2DFO8xSUkN6EqDLWnKa7qSG9YpQdIGzz-tsJTXOXAdm9GE")'
                                    }}
                                />
                                <div className="p-2 absolute bottom-0 w-full">
                                    <p className="text-gray-500 text-xs font-medium truncate">
                                        Mech Wings
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
                <section className="flex-1 relative bg-black flex flex-col items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-10 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
                    <div className="relative w-full h-full max-w-4xl max-h-[80vh] flex items-center justify-center z-0">
                        <div
                            className="w-full h-full bg-contain bg-center bg-no-repeat drop-shadow-[0_0_25px_rgba(217,0,255,0.15)] transform hover:scale-[1.02] transition-transform duration-700 ease-in-out"
                            data-alt="3D Futuristic Avatar standing in idle pose with glowing neon accents"
                            style={{
                                backgroundImage:
                                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA6H6ce5r_GWleJKdGpQDlGiqHq88wIHow522J_cQqmG5X_FuXY9K1aCftfhtJyKCTW7moMK8dyjw8PmWRBT3ZzNeazt_Bmp8XsQTQ5wKBFhh8NbuIYpMjOMeYQEeSsLaOLegSD6Y3zaHmkIMex9ZV2XlsWSw3HMHBp62Cde0Xvy1DPnJDr6IQNz6w0BCPAtCnSnkgrvWH45pfxcSp7Tz04IdrXV1MXSvUeZOglaz-S85GkSOu1FHyykfmLxxHw3qmSAVDslfysbpg")',
                                maskImage:
                                    "linear-gradient(to bottom, black 80%, transparent 100%)",
                                WebkitMaskImage:
                                    "linear-gradient(to bottom, black 80%, transparent 100%)",
                                opacity: "0.9"
                            }}
                        ></div>
                    </div>
                    <div className="absolute bottom-8 z-10">
                        <div className="flex items-center gap-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 shadow-lg">
                            <button
                                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors tooltip"
                                title="Rotate Left"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    rotate_left
                                </span>
                            </button>
                            <div className="w-px h-4 bg-white/10" />
                            <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
                                <span className="material-symbols-outlined text-[20px]">
                                    zoom_out
                                </span>
                            </button>
                            <span className="text-[10px] text-gray-500 font-mono px-2">100%</span>
                            <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
                                <span className="material-symbols-outlined text-[20px]">
                                    zoom_in
                                </span>
                            </button>
                            <div className="w-px h-4 bg-white/10" />
                            <button
                                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                                title="Rotate Right"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    rotate_right
                                </span>
                            </button>
                        </div>
                    </div>
                    <div className="absolute top-6 left-6 z-10">
                        <h1 className="text-4xl font-bold text-white tracking-tighter uppercase opacity-90">
                            Character
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-electric-blue">
                                Construct
                            </span>
                        </h1>
                    </div>
                </section>
                <aside className="w-80 flex flex-col border-l border-border-dark bg-panel-dark z-10 shrink-0">
                    <div className="p-6 pb-2">
                        <div className="w-full aspect-[2/1] rounded-xl border border-primary/50 bg-gradient-to-br from-primary/20 to-black relative overflow-hidden flex flex-col items-center justify-center group">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(217,0,255,0.4),transparent)] opacity-40 group-hover:opacity-60 transition-opacity" />
                            <span className="relative z-10 text-primary font-bold tracking-[0.2em] text-xs uppercase mb-1">
                                Class
                            </span>
                            <h3 className="relative z-10 text-white text-2xl font-bold tracking-widest uppercase glow-text">
                                Legendary
                            </h3>
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                        </div>
                    </div>
                    <div className="px-6 py-4 flex flex-col gap-4 border-b border-border-dark border-dashed">
                        <div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                                Style Points
                            </p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-electric-blue electric-glow">
                                    1,250
                                </span>
                                <span className="text-electric-blue/50 text-sm font-medium">
                                    pts
                                </span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-gray-500 text-[10px] uppercase tracking-wider mb-1">
                                    Speed
                                </p>
                                <div className="h-1 bg-gray-900 rounded-full overflow-hidden border border-white/5">
                                    <div className="h-full bg-white w-[70%]" />
                                </div>
                            </div>
                            <div>
                                <p className="text-gray-500 text-[10px] uppercase tracking-wider mb-1">
                                    Stealth
                                </p>
                                <div className="h-1 bg-gray-900 rounded-full overflow-hidden border border-white/5">
                                    <div className="h-full bg-white w-[40%]" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto px-6 py-4">
                        <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">layers</span>{" "}
                            Loadout
                        </h4>
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="size-8 rounded bg-gray-900 border border-gray-800 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">
                                            checkroom
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm text-gray-200">Neon Jacket</span>
                                        <span className="text-[10px] text-primary">Rare</span>
                                    </div>
                                </div>
                                <button className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-white transition-opacity">
                                    <span className="material-symbols-outlined text-sm">close</span>
                                </button>
                            </div>
                            <div className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="size-8 rounded bg-gray-900 border border-gray-800 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">
                                            visibility
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm text-gray-200">Cyber Visor</span>
                                        <span className="text-[10px] text-gray-500">Common</span>
                                    </div>
                                </div>
                                <button className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-white transition-opacity">
                                    <span className="material-symbols-outlined text-sm">close</span>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 border-t border-border-dark bg-panel-dark">
                        <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                            <span>Changes Unsaved</span>
                            <span className="text-primary cursor-pointer hover:underline">
                                Reset
                            </span>
                        </div>
                        <button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest rounded shadow-[0_0_20px_rgba(217,0,255,0.4)] hover:shadow-[0_0_30px_rgba(217,0,255,0.6)] transition-all flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined">save_as</span>
                            Save Loadout
                        </button>
                    </div>
                </aside>
            </main>
        </>
    );
}
