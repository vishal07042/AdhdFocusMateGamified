import React from 'react';
import { useNavigate } from 'react-router-dom';

// --- Sub-Components for Part 1 (Marketing / Intro) ---

const HeadOne = () => (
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
        <style
            dangerouslySetInnerHTML={{
                __html:
                    "\n        body {\n            font-family: 'Space Grotesk', sans-serif;\n            background-color: #000000;\n        }\n        .glow-border {\n            border: 1px solid rgba(0, 255, 128, 0.2);\n            transition: all 0.3s ease;\n        }\n        .glow-border:hover {\n            border-color: rgba(0, 255, 128, 0.8);\n            box-shadow: 0 0 20px rgba(0, 255, 128, 0.15);\n        }\n        .mesh-gradient {\n            background: radial-gradient(circle at 50% 50%, rgba(102, 0, 204, 0.15) 0%, rgba(0, 0, 0, 0) 70%);\n        }\n        .stat-card {\n            background: linear-gradient(145deg, #0a0a0a 0%, #000000 100%);\n        }\n    "
            }}
        />
    </>
);

const NavbarOne = () => (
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
);

const HeroOne = () =>{ 

    const navigate = useNavigate();
    
    return(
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
                <button className="w-full sm:w-auto px-8 py-4 bg-primary text-black font-bold rounded-xl text-lg hover:shadow-[0_0_30px_rgba(0,255,128,0.4)] transition-all" onClick={() => navigate('/dashboard')}>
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
)};

const StruggleSection = () => (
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
);

const ScienceStatsSection = () => (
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
);


// --- Sub-Components for Part 2 (Deep Dive / Science) ---

const HeadTwo = () => (
    <>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1.0" name="viewport" />
        <title>Neuro-Flow | The Science of Body Doubling</title>
        <link
            href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
            rel="stylesheet"
        />
        <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap"
            rel="stylesheet"
        />
        <link
            href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
            rel="stylesheet"
        />
        <style
            type="text/tailwindcss"
            dangerouslySetInnerHTML={{
                __html:
                    "\n        body {\n            font-family: 'Inter', sans-serif;\n            background-color: #000000;\n        }\n        h1, h2, h3, h4 {\n            font-family: 'Space Grotesk', sans-serif;\n        }\n        .mesh-gradient-bg {\n            background: radial-gradient(circle at 50% 50%, rgba(102, 0, 204, 0.1) 0%, rgba(0, 0, 0, 0) 80%);\n        }\n        .glass-panel {\n            background: rgba(255, 255, 255, 0.03);\n            backdrop-filter: blur(10px);\n            border: 1px solid rgba(255, 255, 255, 0.05);\n        }\n        .citation {\n            font-size: 0.65rem;\n            line-height: 1.4;\n            letter-spacing: 0.02em;\n            color: #666;\n            font-family: 'Inter', sans-serif;\n            font-style: italic;\n        }\n        .brain-glow {\n            filter: drop-shadow(0 0 30px rgba(0, 255, 128, 0.2));\n        }\n        .pathway-line {\n            background: linear-gradient(90deg, transparent, rgba(0, 255, 128, 0.5), transparent);\n            height: 1px;\n            width: 100%;\n        }\n    "
            }}
        />
    </>
);

const NavbarTwo = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-black font-bold text-lg">
                        psychology
                    </span>
                </div>
                <h2 className="text-white text-xl font-bold tracking-tight">
                    Neuro-Flow{" "}
                    <span className="text-primary/60 font-light ml-1 text-sm uppercase tracking-widest">
                        Lab
                    </span>
                </h2>
            </div>
            <div className="hidden md:flex items-center gap-10">
                <a
                    className="text-gray-400 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest"
                    href="#neuroscience"
                >
                    Neuroscience
                </a>
                <a
                    className="text-gray-400 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest"
                    href="#mirror-neurons"
                >
                    Mechanisms
                </a>
                <a
                    className="text-gray-400 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest"
                    href="#regulation"
                >
                    Regulation
                </a>
            </div>
            <button className="border border-primary/50 text-primary px-6 py-2 rounded-full text-xs font-bold hover:bg-primary hover:text-black transition-all">
                WHITE PAPER
            </button>
        </div>
    </nav>
);

const NeuroscienceSection = () => (
    <section
        className="relative min-h-screen flex items-center pt-24 overflow-hidden"
        id="neuroscience"
    >
        <div className="absolute inset-0 mesh-gradient-bg pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.3em] text-primary uppercase mb-6">
                    Executive Function Analysis
                </div>
                <h1 className="text-6xl md:text-7xl font-bold tracking-tighter leading-[0.95] mb-8">
                    The Neuroscience <br /> of{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-purple">
                        Focus
                    </span>
                </h1>
                <p className="text-lg text-gray-400 max-w-xl mb-8 leading-relaxed font-light">
                    Body doubling isn't just a productivity hack—it's a biological bridge.
                    For the ADHD brain, the presence of another acts as a prosthetic
                    prefrontal cortex, stabilizing the neural environment for sustained
                    attention.
                </p>
                <div className="glass-panel p-6 rounded-xl relative">
                    <div className="absolute -left-1 top-0 bottom-0 w-1 bg-primary" />
                    <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-tighter">
                        Prefrontal Cortex (PFC) Stimulation
                    </h4>
                    <p className="text-sm text-gray-400">
                        The presence of a "double" creates a low-level social arousal that
                        compensates for dopamine deficits in the PFC, lowering the threshold
                        for task initiation.
                    </p>
                    <div className="mt-4 citation">
                        [1] Barkley, R. A. (2022). Executive Functions: What They Are, How
                        They Work, and Why They Evolved.
                    </div>
                </div>
            </div>
            <div className="relative">
                <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full" />
                <img
                    alt="3D Brain Model"
                    className="relative z-10 w-full h-auto brain-glow transform hover:scale-105 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkSiJMOqdL0TelC16AB1NRx-IGeKKl4ZLfBRLgmvlTHUyheHJ_sPBCZb4Op5U050YwMkaHWqOgJOCO7zC2vd4hZcUtPY-UFSyq2KoLz7LKQh9hql-L11XyelhgxwV_Drrnyek3Eahb7R14l1NyxWR62iXsTdZp_WCKfkpw3fKuR4AuVMchWpnfqfyE4OhrtOnotTTDeb4DQYsYn3DGYf8UKmZN1szWm1tLeB02A64LelpVx6Gh0QHgg9xm0N3fqfrnmL4a91NGBZA"
                />
                <div className="absolute top-1/4 right-0 glass-panel px-4 py-2 rounded-lg text-[10px] font-bold text-primary border-primary/20">
                    ACTIVE: PREFRONTAL CORTEX
                </div>
            </div>
        </div>
    </section>
);

const MirrorNeuronSection = () => (
    <section className="py-32 relative bg-[#030303]" id="mirror-neurons">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-16 items-center">
                <div className="w-full md:w-1/2 order-2 md:order-1">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="aspect-square glass-panel rounded-2xl flex flex-col items-center justify-center p-8 text-center group hover:border-primary/40 transition-all">
                            <span className="material-symbols-outlined text-4xl text-primary mb-4 opacity-50 group-hover:opacity-100">
                                sync_alt
                            </span>
                            <h4 className="font-bold text-sm mb-2">Neural Resonancy</h4>
                            <div className="citation">Phase-locking behavior</div>
                        </div>
                        <div className="aspect-square glass-panel rounded-2xl flex flex-col items-center justify-center p-8 text-center group hover:border-accent-purple/40 transition-all mt-8">
                            <span className="material-symbols-outlined text-4xl text-accent-purple mb-4 opacity-50 group-hover:opacity-100">
                                visibility
                            </span>
                            <h4 className="font-bold text-sm mb-2">Social Modeling</h4>
                            <div className="citation">Observational task priming</div>
                        </div>
                    </div>
                </div>
                <div className="w-full md:w-1/2 order-1 md:order-2">
                    <h2 className="text-primary text-xs font-bold tracking-[0.4em] uppercase mb-4">
                        The Mimicry Effect
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-bold mb-6">
                        Mirror Neuron <br /> Synchronization
                    </h3>
                    <p className="text-gray-400 leading-relaxed mb-6 font-light">
                        When you observe someone else in a state of focus, your mirror
                        neurons—specialized cells in the premotor cortex—fire as if you were
                        performing the focused activity yourself. This "automatic modeling"
                        bypasses the struggle of internal motivation.
                    </p>
                    <div className="citation max-w-xs">
                        Rizzolatti, G., &amp; Sinigaglia, C. (2010). The functional role of
                        the parieto-frontal mirror circuit.
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const ChemicalPathwaysSection = () => (
    <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
                <h2 className="text-accent-purple text-xs font-bold tracking-[0.4em] uppercase mb-4">
                    Chemical Pathways
                </h2>
                <h3 className="text-4xl md:text-5xl font-bold">
                    Dopamine &amp; Accountability
                </h3>
            </div>
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="glass-panel p-10 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <span className="material-symbols-outlined text-8xl">hub</span>
                    </div>
                    <h4 className="text-xl font-bold mb-4 text-primary">
                        Mesolimbic Trigger
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed mb-8">
                        External presence creates a "social reward" loop, releasing tonic
                        dopamine that sustains the effort required for boring or repetitive
                        tasks.
                    </p>
                    <div className="pathway-line mb-4" />
                    <div className="citation">
                        Neurotransmitter concentration study: +14% dopamine baseline in
                        social-proximal settings.
                    </div>
                </div>
                <div className="lg:col-span-2 glass-panel p-10 rounded-3xl bg-gradient-to-br from-white/5 to-transparent">
                    <div className="flex flex-col h-full justify-between">
                        <div className="flex items-start justify-between">
                            <div>
                                <h4 className="text-xl font-bold mb-2">
                                    The Accountability Matrix
                                </h4>
                                <p className="text-sm text-gray-400 max-w-md">
                                    Cognitive friction is reduced when the "cost" of distraction
                                    is socialized. Body doubling turns individual willpower into
                                    collective momentum.
                                </p>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-accent-purple">82%</div>
                                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                                    Efficiency Delta
                                </div>
                            </div>
                        </div>
                        <div className="mt-12 flex gap-4 overflow-x-auto pb-4">
                            <div className="min-w-[120px] p-4 border border-white/10 rounded-xl bg-black/40">
                                <div className="text-xs text-gray-500 mb-1">Inhibition</div>
                                <div className="text-lg font-bold">High</div>
                            </div>
                            <div className="min-w-[120px] p-4 border border-primary/20 rounded-xl bg-primary/5">
                                <div className="text-xs text-primary/60 mb-1">Body Double</div>
                                <div className="text-lg font-bold">Optimal</div>
                            </div>
                            <div className="min-w-[120px] p-4 border border-white/10 rounded-xl bg-black/40">
                                <div className="text-xs text-gray-500 mb-1">Solo</div>
                                <div className="text-lg font-bold">Low</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const RegulationSection = () => (
    <section className="py-32 bg-black" id="regulation">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="group relative aspect-[4/5] md:aspect-auto md:h-[600px] overflow-hidden rounded-[2.5rem] border border-white/10">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                    <img
                        alt="Neural pattern"
                        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-[2s]"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkSiJMOqdL0TelC16AB1NRx-IGeKKl4ZLfBRLgmvlTHUyheHJ_sPBCZb4Op5U050YwMkaHWqOgJOCO7zC2vd4hZcUtPY-UFSyq2KoLz7LKQh9hql-L11XyelhgxwV_Drrnyek3Eahb7R14l1NyxWR62iXsTdZp_WCKfkpw3fKuR4AuVMchWpnfqfyE4OhrtOnotTTDeb4DQYsYn3DGYf8UKmZN1szWm1tLeB02A64LelpVx6Gh0QHgg9xm0N3fqfrnmL4a91NGBZA"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-12 z-20">
                        <div className="text-primary text-xs font-bold tracking-widest uppercase mb-4">
                            Vagal Tone
                        </div>
                        <h4 className="text-3xl font-bold mb-4">
                            Parasympathetic <br /> Regulation
                        </h4>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-sm">
                            Body doubling reduces the 'fight or flight' response often
                            triggered by daunting tasks, inducing a state of calm alertness
                            optimal for deep work.
                        </p>
                        <div className="citation text-white/50">
                            Heart Rate Variability (HRV) analysis shows 22% increase in
                            parasympathetic activity during co-working.
                        </div>
                    </div>
                </div>
                <div className="group relative aspect-[4/5] md:aspect-auto md:h-[600px] overflow-hidden rounded-[2.5rem] border border-white/10 mt-12 md:mt-24">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                    <div className="absolute inset-0 bg-accent-purple/10 mix-blend-overlay" />
                    <div className="absolute inset-x-0 bottom-0 p-12 z-20">
                        <div className="text-accent-purple text-xs font-bold tracking-widest uppercase mb-4">
                            Structural Support
                        </div>
                        <h4 className="text-3xl font-bold mb-4">
                            Executive Function <br /> Support
                        </h4>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-sm">
                            The visual and auditory presence of a partner provides a
                            "scaffolding" for time-perception and task-sequencing, areas
                            typically impaired in neurodivergent brains.
                        </p>
                        <div className="citation text-white/50">
                            Scaffolding Theory: Vygotsky, L. S. (1978). Mind in society:
                            Development of higher psychological processes.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const ExperienceSection = () => (
    <section className="py-40 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-[#0a0a0a]" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tighter">
                Experience the <span className="text-primary">Neuro-Flow</span> Effect
            </h2>
            <p className="text-gray-400 text-lg mb-12 font-light">
                Stop fighting your biology. Join our digital lab and leverage the
                science of human presence.
            </p>
            <button className="bg-primary text-black px-12 py-5 rounded-full text-xl font-bold hover:shadow-[0_0_50px_rgba(0,255,128,0.4)] transition-all transform hover:-translate-y-1">
                ENTER THE FLOW STATE
            </button>
            <div className="mt-12 flex items-center justify-center gap-6">
                <div className="citation">
                    Science reviewed by ADHD clinical specialists.
                </div>
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <div className="citation">Peer-reviewed methodology.</div>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="py-20 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
                <div className="flex items-center gap-3 mb-6">
                    <div className="size-6 bg-primary rounded flex items-center justify-center">
                        <span className="material-symbols-outlined text-black text-xs font-bold">
                            bolt
                        </span>
                    </div>
                    <span className="text-white font-bold tracking-tight">
                        Neuro-Flow
                    </span>
                </div>
                <p className="text-gray-500 text-sm max-w-sm mb-8 leading-relaxed">
                    Building the future of neurodivergent productivity through rigorous
                    clinical research and gamified behavioral design.
                </p>
                <div className="flex gap-4">
                    <a
                        className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors"
                        href="#"
                    >
                        <span className="material-symbols-outlined text-sm">share</span>
                    </a>
                    <a
                        className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors"
                        href="#"
                    >
                        <span className="material-symbols-outlined text-sm">mail</span>
                    </a>
                </div>
            </div>
            <div>
                <h5 className="text-white font-bold text-sm mb-6 uppercase tracking-widest">
                    Research
                </h5>
                <div className="flex flex-col gap-4 text-sm text-gray-500">
                    <a className="hover:text-primary transition-colors" href="#">
                        Methodology
                    </a>
                    <a className="hover:text-primary transition-colors" href="#">
                        Case Studies
                    </a>
                    <a className="hover:text-primary transition-colors" href="#">
                        White Paper
                    </a>
                    <a className="hover:text-primary transition-colors" href="#">
                        References
                    </a>
                </div>
            </div>
            <div>
                <h5 className="text-white font-bold text-sm mb-6 uppercase tracking-widest">
                    Legal
                </h5>
                <div className="flex flex-col gap-4 text-sm text-gray-500">
                    <a className="hover:text-primary transition-colors" href="#">
                        Privacy Policy
                    </a>
                    <a className="hover:text-primary transition-colors" href="#">
                        Terms of Service
                    </a>
                    <a className="hover:text-primary transition-colors" href="#">
                        Ethics Statement
                    </a>
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-[10px] text-gray-600 uppercase tracking-[0.2em]">
                © 2024 Neuro-Flow Inc. All Neuro-Rights Reserved.
            </div>
            <div className="text-[10px] text-gray-600 uppercase tracking-[0.2em]">
                Optimized for Human Connection
            </div>
        </div>
    </footer>
);

export default function Landing() {
    return (
        <>
            {/* PART 1: Marketing / Introduction */}
            <HeadOne />
            <NavbarOne />
            <HeroOne />
            <StruggleSection />
            <ScienceStatsSection />

            {/* PART 2: Deep Dive / Research */}
            {/* Note: In a real app, this might be a separate page or loaded lazily, 
                but keeping it here as per original structure. */}
            <HeadTwo />
            <NavbarTwo />
            <NeuroscienceSection />
            <MirrorNeuronSection />
            <ChemicalPathwaysSection />
            <RegulationSection />
            <ExperienceSection />
            <Footer />
        </>
    );
}
