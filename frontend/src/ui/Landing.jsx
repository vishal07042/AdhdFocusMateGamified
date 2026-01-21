import React from 'react';

export default function Landing() {
    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Neuro-Flow | Why Body Doubling Works</title>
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
                        "\n        body {\n            font-family: 'Space Grotesk', sans-serif;\n            background-color: #000000;\n        }\n        .glow-border {\n            border: 1px solid rgba(0, 255, 128, 0.2);\n            transition: all 0.3s ease;\n        }\n        .glow-border:hover {\n            border-color: rgba(0, 255, 128, 0.8);\n            box-shadow: 0 0 20px rgba(0, 255, 128, 0.15);\n        }\n        .mesh-gradient {\n            background: radial-gradient(circle at 50% 50%, rgba(102, 0, 204, 0.15) 0%, rgba(0, 0, 0, 0) 70%);\n        }\n        .stat-card {\n            background: linear-gradient(145deg, #0a0a0a 0%, #000000 100%);\n        }\n    "
                }}
            />
            {/* TopNavBar */}
            <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-black font-bold">
                                bolt
                            </span>
                        </div>
                        <h2 className="text-white text-xl font-bold tracking-tight">
                            Neuro-Flow
                        </h2>
                    </div>
                    <div className="hidden md:flex items-center gap-10">
                        <a
                            className="text-gray-400 hover:text-primary transition-colors text-sm font-medium"
                            href="#science"
                        >
                            Science
                        </a>
                        <a
                            className="text-gray-400 hover:text-primary transition-colors text-sm font-medium"
                            href="#struggle"
                        >
                            The Struggle
                        </a>
                        <a
                            className="text-gray-400 hover:text-primary transition-colors text-sm font-medium"
                            href="#benefits"
                        >
                            Benefits
                        </a>
                        <a
                            className="text-gray-400 hover:text-primary transition-colors text-sm font-medium"
                            href="#pricing"
                        >
                            Pricing
                        </a>
                    </div>
                    <button className="bg-primary text-black px-6 py-2.5 rounded-full text-sm font-bold hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,255,128,0.3)]">
                        Start Free Session
                    </button>
                </div>
            </div>
            {/* HeroSection */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
                <div className="absolute inset-0 mesh-gradient pointer-events-none" />
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-purple/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                        </span>
                        ADHD-OPTIMIZED FOCUS ENGINE
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                        Your Brain Works Better <br className="hidden md:block" />{" "}
                        <span className="text-primary italic">With Company</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                        The science-backed secret to overcoming ADHD procrastination. Harness
                        the power of digital body doubling to unlock your flow state instantly.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="w-full sm:w-auto px-8 py-4 bg-primary text-black font-bold rounded-xl text-lg hover:shadow-[0_0_30px_rgba(0,255,128,0.4)] transition-all">
                            Start Your First Session
                        </button>
                        <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-xl text-lg hover:bg-white/10 transition-all">
                            See How It Works
                        </button>
                    </div>
                    <div className="mt-16 flex items-center justify-center gap-8 grayscale opacity-50">
                        <div className="text-xs uppercase tracking-widest text-gray-500">
                            Trusted by 50k+ ADHD brains
                        </div>
                    </div>
                </div>
            </section>
            {/* Section: The ADHD Struggle */}
            <section className="py-24 relative" id="struggle">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-16">
                        <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4">
                            The Challenge
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-bold">
                            The ADHD Struggle is Real
                        </h3>
                    </div>
                    {/* ImageGrid / Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="glow-border bg-white/5 p-8 rounded-2xl flex flex-col gap-6 group">
                            <div className="size-14 rounded-xl bg-accent-purple/20 flex items-center justify-center group-hover:bg-accent-purple/40 transition-colors">
                                <span className="material-symbols-outlined text-accent-purple text-3xl">
                                    hourglass_disabled
                                </span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-3">Task Paralysis</h4>
                                <p className="text-gray-400 leading-relaxed">
                                    When the first step feels like a mountain. We provide the momentum
                                    you need to just start.
                                </p>
                            </div>
                            <div className="mt-auto pt-4 flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider">
                                <span>Overcome the freeze</span>
                                <span className="material-symbols-outlined text-sm">
                                    arrow_forward
                                </span>
                            </div>
                        </div>
                        {/* Card 2 */}
                        <div className="glow-border bg-white/5 p-8 rounded-2xl flex flex-col gap-6 group">
                            <div className="size-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
                                <span className="material-symbols-outlined text-primary text-3xl">
                                    noise_aware
                                </span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-3">Distractibility</h4>
                                <p className="text-gray-400 leading-relaxed">
                                    Silencing the internal noise and external chaos. Lock into a
                                    dedicated focus container.
                                </p>
                            </div>
                            <div className="mt-auto pt-4 flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider">
                                <span>Find your flow</span>
                                <span className="material-symbols-outlined text-sm">
                                    arrow_forward
                                </span>
                            </div>
                        </div>
                        {/* Card 3 */}
                        <div className="glow-border bg-white/5 p-8 rounded-2xl flex flex-col gap-6 group">
                            <div className="size-14 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                                <span className="material-symbols-outlined text-white text-3xl">
                                    schedule
                                </span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-3">Time Blindness</h4>
                                <p className="text-gray-400 leading-relaxed">
                                    Stop wondering where the last four hours went. Master your
                                    schedule with visual cues.
                                </p>
                            </div>
                            <div className="mt-auto pt-4 flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider">
                                <span>Master your day</span>
                                <span className="material-symbols-outlined text-sm">
                                    arrow_forward
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Section: Science & Stats */}
            <section className="py-24 bg-[#050505] relative overflow-hidden" id="science">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4">
                                Neural Feedback
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                                The Pre-Frontal <br /> Cortex Assist
                            </h3>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                Body doubling works because it provides an external source of
                                dopamine and accountability. It signals to your nervous system that
                                it's "safe to focus," reducing the friction of starting a task.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-sm">
                                            check
                                        </span>
                                    </div>
                                    <span className="text-gray-200">Mirror neuron activation</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-sm">
                                            check
                                        </span>
                                    </div>
                                    <span className="text-gray-200">Executive function bridging</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary text-sm">
                                            check
                                        </span>
                                    </div>
                                    <span className="text-gray-200">
                                        Parasympathetic nervous system calm
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="stat-card p-8 rounded-2xl border border-white/5 flex flex-col justify-center">
                                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                                    2x
                                </div>
                                <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">
                                    Productivity Boost
                                </div>
                            </div>
                            <div className="stat-card p-8 rounded-2xl border border-white/5 flex flex-col justify-center">
                                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                                    90%
                                </div>
                                <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">
                                    Less Distraction
                                </div>
                            </div>
                            <div className="stat-card p-8 rounded-2xl border border-white/5 flex flex-col justify-center">
                                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                                    0
                                </div>
                                <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">
                                    Judgment
                                </div>
                            </div>
                            <div className="stat-card p-8 rounded-2xl border border-white/5 flex flex-col justify-center">
                                <div className="text-4xl md:text-5xl font-bold text-accent-purple mb-2">
                                    85%
                                </div>
                                <div className="text-gray-400 text-sm font-medium uppercase tracking-wider">
                                    Lower Stress
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Visual Divider */}
            <div className="w-full h-[400px] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-black to-black" />
                <div
                    className="w-full h-full opacity-30 bg-center bg-no-repeat bg-cover"
                    data-alt="Futuristic digital brain neural network glowing green and purple"
                    style={{
                        backgroundImage:
                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkSiJMOqdL0TelC16AB1NRx-IGeKKl4ZLfBRLgmvlTHUyheHJ_sPBCZb4Op5U050YwMkaHWqOgJOCO7zC2vd4hZcUtPY-UFSyq2KoLz7LKQh9hql-L11XyelhgxwV_Drrnyek3Eahb7R14l1NyxWR62iXsTdZp_WCKfkpw3fKuR4AuVMchWpnfqfyE4OhrtOnotTTDeb4DQYsYn3DGYf8UKmZN1szWm1tLeB02A64LelpVx6Gh0QHgg9xm0N3fqfrnmL4a91NGBZA")'
                    }}
                />
            </div>
            {/* Final CTA */}
            <section className="py-24 bg-black">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
                        Ready to enter <span className="text-primary">Flow</span>?
                    </h2>
                    <p className="text-gray-400 text-lg mb-12">
                        Join thousands of ADHD creators, students, and professionals working
                        together in silence.
                    </p>
                    <div className="inline-block p-1 bg-gradient-to-r from-primary/50 to-accent-purple/50 rounded-2xl">
                        <div className="bg-black rounded-xl p-8 md:p-12">
                            <button className="bg-primary text-black px-12 py-5 rounded-xl text-xl font-bold hover:shadow-[0_0_40px_rgba(0,255,128,0.5)] transition-all mb-6">
                                Claim Your 7-Day Free Pass
                            </button>
                            <p className="text-sm text-gray-500">
                                No credit card required. Cancel anytime.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* Footer */}
            <footer className="py-12 border-t border-white/5 text-gray-500">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="size-6 bg-white/10 rounded flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-xs">
                                bolt
                            </span>
                        </div>
                        <span className="text-white font-bold tracking-tight">Neuro-Flow</span>
                    </div>
                    <div className="flex gap-8 text-sm">
                        <a className="hover:text-white transition-colors" href="#">
                            Privacy
                        </a>
                        <a className="hover:text-white transition-colors" href="#">
                            Terms
                        </a>
                        <a className="hover:text-white transition-colors" href="#">
                            Science PDF
                        </a>
                        <a className="hover:text-white transition-colors" href="#">
                            Contact
                        </a>
                    </div>
                    <div className="text-sm">© 2024 Neuro-Flow Inc. Optimized for ADHD.</div>
                </div>
            </footer>
        </>
    );
}
