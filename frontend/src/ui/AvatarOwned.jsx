
import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
    OrbitControls,
    useGLTF,
    useAnimations,
    Environment,
    ContactShadows,
    PerspectiveCamera,
    Float,
    Center,
    Html,
    useProgress
} from '@react-three/drei';

// --- CONFIGURATION ---
const MODELS = {
    rosa: {
        id: 'rosa',
        name: 'Rosa Saeles',
        url: '/3dCharacters/RosaSaelescharacter.glb',
        description: 'Your starting companion. Reliable and focus-ready.',
        unlockCondition: 'Default',
        levelRequired: 0
    },
    titans: { // Assuming characterOne is the 'upgrade'
        id: 'titans',
        name: 'Titan One',
        url: '/3dCharacters/RosaSaelescharacter.glb',
        description: 'Advanced focus assist unit with enhanced feedback.',
        unlockCondition: 'Reach Level 5',
        levelRequired: 5
    }
};

const ANIMATION_TIERS = {
    basic: { level: 0, anims: ['idle', 'looking around'] }, // Guesses, will adapt to what's found
    active: { level: 2, anims: ['walking', 'run'] },
    celebration: { level: 5, anims: ['dance', 'jump'] }
};

const DEFAULT_ANIMATION = 'Capoeira0';

// Keep the generic Mixamo clip at the bottom of the list
const sortAnimations = (animations) =>
    [...animations].sort((a, b) => {
        const aIsMixamo = a.toLowerCase().includes('mixamo');
        const bIsMixamo = b.toLowerCase().includes('mixamo');
        return Number(aIsMixamo) - Number(bIsMixamo);
    });

// --- COMPONENTS ---

function Loader() {
    const { progress } = useProgress();
    return (
        <Html center>
            <div className="flex flex-col items-center gap-2 w-64">
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <span className="text-[10px] text-primary uppercase tracking-widest font-bold">
                    Loading Assets: {Math.round(progress)}%
                </span>
            </div>
        </Html>
    );
}

function AvatarDisplay({ modelUrl, currentAnimation, onAnimationsLoaded, scale = 1 }) {
    const { scene, animations } = useGLTF(modelUrl);
    const { actions, names } = useAnimations(animations, scene);

    useEffect(() => {
        if (onAnimationsLoaded) {
            onAnimationsLoaded(names);
        }
    }, [names, onAnimationsLoaded]);

    useEffect(() => {
        // Stop all current actions
        Object.values(actions).forEach(action => action.stop());

        if (currentAnimation && actions[currentAnimation]) {
            actions[currentAnimation].reset().fadeIn(0.5).play();
        } else if (names.length > 0) {
            // Play first available if requested one isn't found
            const fallback = names.find(n => n.toLowerCase().includes('idle')) || names[0];
            actions[fallback]?.reset().fadeIn(0.5).play();
        }
    }, [currentAnimation, actions, names]);

    // Apply specific material override if locked
    useEffect(() => {
        scene.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;

                // If you wanted a "hologram" or "locked" look, you could apply it here
                // For now we keep the original look but maybe darker if intended
            }
        });
    }, [scene]);

    return <primitive object={scene} scale={scale} position={[0, -1, 0]} />;
}

export default function AvatarOwned() {
    // State
    const [userLevel, setUserLevel] = useState(5); // Demo: start at level 5 so every model is unlocked
    const [selectedModelId, setSelectedModelId] = useState('rosa');
    const [currentAnimation, setCurrentAnimation] = useState(DEFAULT_ANIMATION);
    const [availableModelAnims, setAvailableModelAnims] = useState([]);
    const [avatarScale, setAvatarScale] = useState(0.01);

    const selectedModel = MODELS[selectedModelId];
    const isModelLocked = userLevel < selectedModel.levelRequired;

    const handleAnimationsLoaded = useCallback((names) => {
        setAvailableModelAnims(names);
        setCurrentAnimation((prev) => {
            if (prev && names.includes(prev)) return prev;
            return names.find((name) => name.toLowerCase().includes('capoeira'))
                || names.find((name) => name.toLowerCase().includes('idle'))
                || names[0]
                || prev;
        });
    }, []);

    // Determine unlocked animations for the CURRENT model (even if model is locked, show what it HAS)
    // In a real app, this map would be precise.

    // Group animations by tier for display
    const getAnimationStatus = (animName) => {
        const lowerName = animName.toLowerCase();
        // Simple heuristic mapping since we don't know exact GLB animation names beforehand
        // In a real app, this map would be precise.

        if (userLevel >= 5) return 'unlocked';

        // Mock logic: unlock based on approximate naming or random index if unknown
        // For demo: Idle is always unlocked. 'Run'/'Walk' need level 3. 'Dance' needs level 5.
        if (lowerName.includes('idle')) return 'unlocked';
        if (userLevel >= 3 && (lowerName.includes('walk') || lowerName.includes('run'))) return 'unlocked';

        return 'locked';
    };

    return (
        <div className="w-full h-screen bg-[#050505] text-white font-['Space_Grotesk'] flex overflow-hidden">

            {/* LEFT SIDE: 3D PREVIEW */}
            <div className="relative flex-1 bg-gradient-to-br from-gray-900 to-black">
                <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 45 }}>
                    <Suspense fallback={<Loader />}>
                        <Environment preset="city" />
                        <ambientLight intensity={0.4} />
                        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

                        <Center>
                            <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
                                <AvatarDisplay
                                    key={selectedModel.url} // Re-mount on model change
                                    modelUrl={selectedModel.url}
                                    currentAnimation={currentAnimation}
                                    onAnimationsLoaded={handleAnimationsLoaded}
                                    scale={avatarScale}
                                />
                            </Float>
                        </Center>

                        <ContactShadows position={[0, -1, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
                    </Suspense>
                    <OrbitControls
                        makeDefault
                        enablePan={true}
                        enableZoom={true}
                        minDistance={2}
                        maxDistance={10}
                        target={[0, 1, 0]}
                    />
                </Canvas>

                {/* Model Info Overlay */}
                <div className="absolute bottom-8 left-8 max-w-md">
                    <h1 className="text-6xl font-bold uppercase tracking-tighter mb-2">
                        {selectedModel.name}
                    </h1>
                    <p className="text-gray-400 text-lg mb-4">{selectedModel.description}</p>

                    {isModelLocked ? (
                        <div className="px-4 py-2 bg-red-500/10 border border-red-500/50 rounded-lg inline-flex items-center gap-2 text-red-500 font-bold uppercase tracking-widest text-xs">
                            <span className="material-symbols-outlined text-sm">lock</span>
                            Locked • Requirements: {selectedModel.unlockCondition}
                        </div>
                    ) : (
                        <div className="px-4 py-2 bg-primary/10 border border-primary/50 rounded-lg inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                            <span className="material-symbols-outlined text-sm">verified</span>
                            Owned • Active Companion
                        </div>
                    )}
                </div>
            </div>

            {/* RIGHT SIDE: PROGRESSION HUB */}
            <div className="w-[400px] h-full bg-[#0a0a0a] border-l border-white/10 flex flex-col">

                {/* Header */}
                <div className="p-8 border-b border-white/10">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Your Progress</span>
                        <span className="text-primary font-mono font-bold">LVL {userLevel}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-primary to-purple-500 w-[60%]" />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">1,240 XP to next level</p>
                </div>

                {/* Model Selector */}
                <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-lg">accessibility_new</span>
                            AVATAR MODELS
                        </h3>
                        <div className="flex flex-col gap-3">
                            {Object.values(MODELS).map(model => {
                                const locked = userLevel < model.levelRequired;
                                return (
                                    <button
                                        key={model.id}
                                        onClick={() => setSelectedModelId(model.id)}
                                        className={`relative w-full text-left p-4 rounded-xl border transition-all duration-300 group ${selectedModelId === model.id
                                            ? 'bg-white/10 border-primary shadow-[0_0_20px_rgba(0,255,100,0.1)]'
                                            : 'bg-black/20 border-white/5 hover:bg-white/5'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="font-bold text-sm uppercase tracking-wider mb-1 group-hover:text-primary transition-colors">
                                                    {model.name}
                                                </div>
                                                <div className="text-[10px] text-gray-500 uppercase tracking-widest">
                                                    {locked ? `Unlocks @ Lvl ${model.levelRequired}` : 'Unlocked'}
                                                </div>
                                            </div>
                                            {locked && (
                                                <span className="material-symbols-outlined text-gray-600">lock</span>
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Animation List */}
                    <div>
                        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-lg">animation</span>
                            ANIMATION LIBRARY
                        </h3>

                        {availableModelAnims.length === 0 ? (
                            <div className="p-4 text-center text-gray-600 text-xs uppercase animate-pulse">
                                Scanning animations...
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-2">
                                {sortAnimations(availableModelAnims).map((anim) => {
                                    const status = getAnimationStatus(anim); // 'locked' | 'unlocked'
                                    const isLocked = status === 'locked';

                                    return (
                                        <button
                                            key={anim}
                                            disabled={isLocked}
                                            onClick={() => setCurrentAnimation(anim)}
                                            className={`flex items-center justify-between p-3 rounded-lg border text-xs font-medium uppercase tracking-wider transition-all ${currentAnimation === anim && !isLocked
                                                ? 'bg-primary/20 border-primary text-white'
                                                : isLocked
                                                    ? 'bg-black/40 border-white/5 text-gray-600 cursor-not-allowed'
                                                    : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                                }`}
                                        >
                                            <span>{anim.replace(/[_-]/g, ' ')}</span>
                                            {isLocked ? (
                                                <span className="material-symbols-outlined text-[14px]">lock</span>
                                            ) : (
                                                <span className={`material-symbols-outlined text-[14px] ${currentAnimation === anim ? 'text-primary' : 'opacity-0'}`}>
                                                    play_arrow
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Scale Control */}
                <div className="px-6 pb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                        Scale Calibration
                    </label>
                    <div className="flex items-center gap-2">
                        <input
                            type="range"
                            min="0.01"
                            max="3"
                            step="0.01"
                            value={avatarScale}
                            onChange={(e) => setAvatarScale(parseFloat(e.target.value))}
                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:scale-125 transition-all"
                        />
                        <span className="text-xs font-mono text-primary w-8 text-right">{avatarScale.toFixed(2)}x</span>
                    </div>
                </div>

                {/* Footer Controls */}
                <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-md">
                    <button
                        onClick={() => setUserLevel(l => Math.min(l + 1, 10))}
                        className="w-full py-3 mb-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest text-gray-400"
                    >
                        [DEBUG] LEVEL UP (+1 XP)
                    </button>
                    <button className="w-full py-4 bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-widest rounded-lg shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined">check_circle</span>
                        Equip Avatar
                    </button>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.02);
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 10px;
                }
            `}</style>
        </div>
    );
}

// Preload models for smoother transitions
useGLTF.preload(MODELS.rosa.url);
useGLTF.preload(MODELS.titans.url);