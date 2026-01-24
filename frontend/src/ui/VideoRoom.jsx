import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Peer from 'peerjs';

export default function VideoRoom() {
    const navigate = useNavigate();
    const { roomId } = useParams();
    const [peer, setPeer] = useState(null);
    const [peerId, setPeerId] = useState('');
    const [remotePeerId, setRemotePeerId] = useState('');
    const [call, setCall] = useState(null);
    const [connectionStatus, setConnectionStatus] = useState('Initializing...');
    const [isConnected, setIsConnected] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [sessionTime, setSessionTime] = useState(0);
    const [isSessionActive, setIsSessionActive] = useState(false);

    const localVideoRef = useRef(null);
    const remoteVideoRef = useRef(null);
    const [remoteStream, setRemoteStream] = useState(null);
    const localStreamRef = useRef(null);
    const timerIntervalRef = useRef(null);

    // Handle remote stream video attachment
    useEffect(() => {
        if (remoteVideoRef.current && remoteStream) {
            remoteVideoRef.current.srcObject = remoteStream;
        }
    }, [remoteStream, isConnected]);

    // Initialize PeerJS and get local media stream
    useEffect(() => {
        const initializePeer = async () => {
            try {
                // Get user media
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: { ideal: 1280 },
                        height: { ideal: 720 },
                        facingMode: 'user'
                    },
                    audio: {
                        echoCancellation: true,
                        noiseSuppression: true,
                        autoGainControl: true
                    }
                });

                localStreamRef.current = stream;
                if (localVideoRef.current) {
                    localVideoRef.current.srcObject = stream;
                }

                // Initialize PeerJS with a more reliable configuration
                // Initialize PeerJS with default public server
                const newPeer = new Peer(roomId || undefined, {
                    debug: 2,
                    config: {
                        iceServers: [
                            { urls: 'stun:stun.l.google.com:19302' },
                            { urls: 'stun:stun1.l.google.com:19302' }
                        ]
                    }
                });

                newPeer.on('open', (id) => {
                    console.log('My peer ID is: ' + id);
                    setPeerId(id);
                    setPeer(newPeer);
                    setConnectionStatus('Waiting for partner...');
                });

                newPeer.on('call', (incomingCall) => {
                    console.log('Receiving call...');
                    setConnectionStatus('Partner found! Connecting...');

                    incomingCall.answer(stream);

                    incomingCall.on('stream', (mediaStream) => {
                        console.log('Received remote stream');
                        setRemoteStream(mediaStream); // Set state
                        setIsConnected(true);
                        setConnectionStatus('Connected');
                        setIsSessionActive(true);
                        setCall(incomingCall);
                    });

                    incomingCall.on('close', () => {
                        setConnectionStatus('Partner disconnected');
                        setIsConnected(false);
                        setRemoteStream(null); // Clear stream
                        setIsSessionActive(false);
                    });
                });

                newPeer.on('disconnected', () => {
                    setConnectionStatus('Disconnected from server');
                    setIsConnected(false);
                    setRemoteStream(null);
                });

                newPeer.on('error', (error) => {
                    console.error('PeerJS error:', error);
                    setConnectionStatus(`Error: ${error.type}`);
                });

            } catch (error) {
                console.error('Error accessing media devices:', error);
                setConnectionStatus('Camera/Microphone access denied');
            }
        };

        initializePeer();

        // Cleanup on unmount
        return () => {
            if (localStreamRef.current) {
                localStreamRef.current.getTracks().forEach(track => track.stop());
            }
            if (call) {
                call.close();
            }
            if (peer) {
                peer.destroy();
            }
            if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
            }
            setRemoteStream(null);
        };
    }, []);

    // Session timer
    useEffect(() => {
        if (isSessionActive && !timerIntervalRef.current) {
            timerIntervalRef.current = setInterval(() => {
                setSessionTime(prev => prev + 1);
            }, 1000);
        } else if (!isSessionActive && timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
            timerIntervalRef.current = null;
        }

        return () => {
            if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
            }
        };
    }, [isSessionActive]);

    // Call a partner
    const callPeer = async () => {
        if (!peer || !remotePeerId || !localStreamRef.current) {
            alert('Please enter a valid peer ID and ensure camera is ready');
            return;
        }

        setConnectionStatus('Calling partner...');
        const outgoingCall = peer.call(remotePeerId, localStreamRef.current);

        outgoingCall.on('stream', (mediaStream) => {
            console.log('Received remote stream');
            setRemoteStream(mediaStream); // Set state
            setIsConnected(true);
            setConnectionStatus('Connected');
            setIsSessionActive(true);
        });

        outgoingCall.on('close', () => {
            setConnectionStatus('Partner disconnected');
            setIsConnected(false);
            setRemoteStream(null); // Clear stream
            setIsSessionActive(false);
        });

        setCall(outgoingCall);
    };

    // Toggle mute
    const toggleMute = () => {
        if (localStreamRef.current) {
            const audioTrack = localStreamRef.current.getAudioTracks()[0];
            if (audioTrack) {
                audioTrack.enabled = !audioTrack.enabled;
                setIsMuted(!audioTrack.enabled);
            }
        }
    };

    // Toggle video
    const toggleVideo = () => {
        if (localStreamRef.current) {
            const videoTrack = localStreamRef.current.getVideoTracks()[0];
            if (videoTrack) {
                videoTrack.enabled = !videoTrack.enabled;
                setIsVideoOff(!videoTrack.enabled);
            }
        }
    };

    // End session
    const endSession = () => {
        if (call) {
            call.close();
        }
        if (localStreamRef.current) {
            localStreamRef.current.getTracks().forEach(track => track.stop());
        }
        if (peer) {
            peer.destroy();
        }
        navigate('/dashboard');
    };

    // Format time
    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <>
            <meta charSet="utf-8" />
            <meta content="width=device-width, initial-scale=1.0" name="viewport" />
            <title>Focus Session - Video Room</title>
            <link
                href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
                rel="stylesheet"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                rel="stylesheet"
            />
            <div className="bg-black text-white font-['Space_Grotesk'] h-screen w-full overflow-hidden flex flex-col">
                {/* Header */}
                <header className="px-6 py-4 border-b border-white/10 bg-black/80 backdrop-blur-sm flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-primary animate-pulse' : 'bg-gray-500'}`} />
                            <span className="text-sm font-medium text-white/80">{connectionStatus}</span>
                        </div>
                        {isSessionActive && (
                            <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                                <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                                <span className="text-primary font-bold text-sm font-mono">{formatTime(sessionTime)}</span>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={endSession}
                        className="px-4 py-2 bg-red-600/20 border border-red-600/30 text-red-400 rounded-lg hover:bg-red-600/30 transition-all text-sm font-medium flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined text-sm">call_end</span>
                        End Session
                    </button>
                </header>

                {/* Main Video Area */}
                <main className="flex-1 relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
                    {/* Remote Video (Large) */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {isConnected ? (
                            <video
                                ref={remoteVideoRef}
                                autoPlay
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-32 h-32 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary" style={{ fontSize: '64px' }}>
                                        person_search
                                    </span>
                                </div>
                                <p className="text-white/60 text-lg">{connectionStatus}</p>
                                {peerId && (
                                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 max-w-md">
                                        <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Your Room ID</p>
                                        <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-lg">
                                            <code className="text-primary font-mono text-sm">{peerId}</code>
                                            <button
                                                onClick={() => navigator.clipboard.writeText(peerId)}
                                                className="ml-auto text-white/60 hover:text-white transition-colors"
                                            >
                                                <span className="material-symbols-outlined text-sm">content_copy</span>
                                            </button>
                                        </div>
                                        <p className="text-white/40 text-xs mt-4 mb-2">Or enter Partner's Room ID</p>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={remotePeerId}
                                                onChange={(e) => setRemotePeerId(e.target.value)}
                                                placeholder="Enter peer ID..."
                                                className="flex-1 bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-primary/50"
                                            />
                                            <button
                                                onClick={callPeer}
                                                className="px-4 py-2 bg-primary text-black rounded-lg font-bold hover:bg-primary/90 transition-all text-sm"
                                            >
                                                Call
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Local Video (Small PiP) */}
                    <div className="absolute bottom-6 right-6 w-64 h-48 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black">
                        <video
                            ref={localVideoRef}
                            autoPlay
                            muted
                            playsInline
                            className="w-full h-full object-cover mirror"
                        />
                        <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 rounded text-xs text-white/80">
                            You
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                        <button
                            onClick={toggleMute}
                            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${isMuted
                                ? 'bg-red-600 hover:bg-red-700'
                                : 'bg-white/10 hover:bg-white/20 backdrop-blur-md'
                                }`}
                        >
                            <span className="material-symbols-outlined">
                                {isMuted ? 'mic_off' : 'mic'}
                            </span>
                        </button>
                        <button
                            onClick={toggleVideo}
                            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${isVideoOff
                                ? 'bg-red-600 hover:bg-red-700'
                                : 'bg-white/10 hover:bg-white/20 backdrop-blur-md'
                                }`}
                        >
                            <span className="material-symbols-outlined">
                                {isVideoOff ? 'videocam_off' : 'videocam'}
                            </span>
                        </button>
                    </div>
                </main>

                <style>{`
                    .mirror {
                        transform: scaleX(-1);
                    }
                `}</style>
            </div>
        </>
    );
}
