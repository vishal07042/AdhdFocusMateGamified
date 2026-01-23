import React, { useState, useEffect, useRef, Suspense } from 'react';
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
    useProgress,
    Html,
    Grid
} from '@react-three/drei';
import * as THREE from 'three';

// --- CONFIGURATION ---
// const STACY_URL = '/3dCharacters/characterOne.glb';

const STACY_URL = '/3dCharacters/RosaSaelescharacter.glb';


// --- LOGGING UTILITY ---
const logUpdate = (phase, status, message) => {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] [${phase}] ${status}: ${message}`);
};

// --- CORE COMPONENTS ---

function Loader() {
    const { progress } = useProgress();
    return (
        <Html center>
            <div className="flex flex-col items-center gap-2">
                <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <span className="text-[10px] text-primary uppercase tracking-widest font-bold">
                    Decoding Matrix: {Math.round(progress)}%
                </span>
            </div>
        </Html>
    );
}

function Avatar({ hairColor, currentAnimation, onAnimationsLoaded, scale = 1 }) {
    const { scene, animations } = useGLTF(STACY_URL);
    const { ref, actions, names } = useAnimations(animations, scene);

    // Notify parent of available animations
    useEffect(() => {
        if (names.length > 0) {
            logUpdate('Loader', 'Success', `Found ${names.length} animations: ${names.join(', ')}`);
            onAnimationsLoaded(names);
        }
    }, [names, onAnimationsLoaded]);

    // Apply customizations
    useEffect(() => {
        logUpdate('Customization', 'Applying', `Updating hair to ${hairColor}`);
        scene.traverse((child) => {
            if (child.isMesh) {
                // Stacy specific meshes: 'stacy' is the main skin, she has a separate hair/top area.
                // We'll also look for 'Wolf3D' patterns if a RPM model is used later.
                const name = child.name.toLowerCase();
                if (name.includes('hair') || name.includes('top') || name.includes('head')) {
                    // Create a new material if it's shared, to avoid affecting other parts
                    if (child.material) {
                        child.material = child.material.clone();
                        child.material.color.set(hairColor);
                    }
                }

                child.castShadow = true;
                child.receiveShadow = true;
            }
        });
    }, [scene, hairColor]);

    // Handle Animations
    useEffect(() => {
        if (actions && actions[currentAnimation]) {
            logUpdate('Animation', 'Transition', `Switching to ${currentAnimation}`);
            Object.values(actions).forEach(action => action.fadeOut(0.5));
            actions[currentAnimation].reset().fadeIn(0.5).play();
        } else if (names.length > 0) {
            const fallback = names.includes('idle') ? 'idle' : names[0];
            logUpdate('Animation', 'Warning', `Target "${currentAnimation}" missing. Fallback to "${fallback}"`);
            actions[fallback]?.fadeIn(0.5).play();
        }
    }, [currentAnimation, actions, names]);

    return <primitive object={scene} ref={ref} scale={scale} position={[0, -1, 0]} />;
}

const EditorUI = ({ hairColor, setHairColor, currentAnimation, setCurrentAnimation, animationsList, avatarScale, setAvatarScale }) => {
    return (
        <div className="absolute top-0 right-0 w-80 h-full glass-panel z-10 flex flex-col p-6 overflow-y-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter glow-text">
                    Studio <span className="text-primary">Customizer</span>
                </h2>
                <p className="text-gray-400 text-sm">Real-time WebGL Avatar Studio.</p>
            </div>

            {/* HAIR COLOR */}
            {/* <div className="mb-8">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 block">
                    Hair Pigment
                </label>
                <div className="grid grid-cols-5 gap-2">
                    {['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#8B4513', '#000000', '#FFFFFF'].map((color) => (
                        <button
                            key={color}
                            onClick={() => setHairColor(color)}
                            className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 ${hairColor === color ? 'border-primary shadow-neon' : 'border-transparent'}`}
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </div> */}

            {/* ANIMATIONS */}
            <div className="mb-8 flex-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 block">
                    Animation Protocol
                </label>
                <div className="flex flex-col gap-2 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                    {animationsList.length > 0 ? animationsList.map((anim) => (
                        <button
                            key={anim}
                            onClick={() => setCurrentAnimation(anim)}
                            className={`text-left px-4 py-3 rounded-lg border transition-all flex items-center justify-between group ${currentAnimation === anim
                                ? 'bg-primary/20 border-primary text-white shadow-neon'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                }`}
                        >
                            <span className="text-xs font-bold uppercase tracking-wider">{anim}</span>
                            <span className={`material-symbols-outlined text-sm transition-transform ${currentAnimation === anim ? 'rotate-90' : 'group-hover:translate-x-1'}`}>
                                play_arrow
                            </span>
                        </button>
                    )) : (
                        <div className="animate-pulse text-gray-600 text-[10px] uppercase">Scanning sequences...</div>
                    )}
                </div>
            </div>

            {/* SCALE CONTROL */}
            <div className="mb-4">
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

            {/* LOGS PANEL */}
            <div className="mt-auto h-32 bg-black/40 rounded border border-white/5 p-3 font-mono text-[9px] text-gray-500 flex flex-col gap-1 overflow-hidden">
                <div className="flex justify-between text-primary/40 border-b border-white/5 pb-1 mb-1">
                    <span>CORE_LOG</span>
                    <span className="animate-pulse">ONLINE</span>
                </div>
                <div className="flex flex-col-reverse gap-1 overflow-y-auto">
                    <div className="text-white opacity-80"> Ready for deployment...</div>
                    <div>Rendering engine: WebGL 2.0</div>
                    <div> Shaders compiled successfully</div>
                    <div> Mesh data synchronized</div>
                </div>
            </div>

            <button className="w-full h-12 mt-4 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest rounded shadow-neon transition-all flex items-center justify-center gap-2">
                Finalize Construct
            </button>
        </div>
    );
};

export default function AvatarEditor() {
    const [hairColor, setHairColor] = useState('#00FF00');
    const [currentAnimation, setCurrentAnimation] = useState('idle');
    const [availableAnimations, setAvailableAnimations] = useState([]);
    const [avatarScale, setAvatarScale] = useState(0.2);

    useEffect(() => {
        logUpdate('Main', 'Init', 'Nexus Avatar Studio v1.0.4');
    }, []);

    return (
        <div className="w-full h-screen bg-[#050505] relative flex overflow-hidden font-sans">
            {/* 3D VIEWPORT */}
            <div className="flex-1 relative cursor-grab active:cursor-grabbing">
                <Canvas shadows gl={{ antialias: true }}>
                    <PerspectiveCamera makeDefault position={[0, 1.2, 5]} fov={40} />

                    <Suspense fallback={<Loader />}>
                        <Environment preset="city" />
                        <color attach="background" args={['#15151a']} />
                        <ambientLight intensity={0.5} />
                        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                        <pointLight position={[-10, -10, -10]} intensity={1} />

                        <Grid
                            position={[0, -0.01, 0]}
                            args={[10, 10]}
                            cellColor="#444"
                            sectionColor="#888"
                            fadeDistance={30}
                            fadeStrength={1}
                        />

                        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                            <Center>
                                <Avatar
                                    hairColor={hairColor}
                                    currentAnimation={currentAnimation}
                                    onAnimationsLoaded={setAvailableAnimations}
                                    scale={avatarScale}
                                />
                            </Center>
                        </Float>

                        <ContactShadows
                            position={[0, -1, 0]}
                            opacity={0.6}
                            scale={15}
                            blur={2}
                            far={10}
                        />
                    </Suspense>

                    <OrbitControls
                        makeDefault
                        enablePan={true}
                        enableZoom={true}
                        minDistance={2}
                        maxDistance={50}
                        minPolarAngle={0}
                        maxPolarAngle={Math.PI / 1.7}
                        target={[0, 1, 0]}
                    />
                </Canvas>

                {/* HUD */}
                <div className="absolute top-10 left-10 pointer-events-none select-none">
                    <div className="text-primary text-[10px] font-bold uppercase tracking-[0.5em] mb-2 animate-pulse">
                        System Synchronized
                    </div>
                    <h1 className="text-7xl font-bold text-white tracking-tighter leading-none opacity-90">
                        AVATAR<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-electric-blue">
                            STUDIO
                        </span>
                    </h1>
                    <div className="mt-8 flex flex-col gap-2">
                        <div className="flex items-center gap-4">
                            <div className="w-32 h-[1px] bg-white/10" />
                            <span className="text-[10px] text-gray-500 font-mono tracking-widest">S_ID: 0x9942</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-[1px] bg-white/10" />
                            <span className="text-[10px] text-gray-500 font-mono tracking-widest">NET: ENCRYPTED</span>
                        </div>
                    </div>
                </div>

                {/* BOTTOM HUD */}
                <div className="absolute bottom-10 left-10 flex gap-6">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Rotation</span>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => <div key={i} className={`w-4 h-1 ${i < 4 ? 'bg-primary' : 'bg-white/5'}`} />)}
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Zoom</span>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => <div key={i} className={`w-4 h-1 ${i < 3 ? 'bg-electric-blue' : 'bg-white/5'}`} />)}
                        </div>
                    </div>
                </div>
            </div>

            {/* EDITOR UI */}
            <EditorUI
                hairColor={hairColor}
                setHairColor={setHairColor}
                currentAnimation={currentAnimation}
                setCurrentAnimation={setCurrentAnimation}
                setCurrentAnimation={setCurrentAnimation}
                animationsList={availableAnimations}
                avatarScale={avatarScale}
                setAvatarScale={setAvatarScale}
            />
        </div>
    );
}
