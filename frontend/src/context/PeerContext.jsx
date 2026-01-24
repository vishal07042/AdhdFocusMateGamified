import React, { createContext, useContext, useEffect, useState } from 'react';
import Peer from 'peerjs';

const PeerContext = createContext(null);

export const usePeer = () => useContext(PeerContext);

export const PeerProvider = ({ children }) => {
    const [peer, setPeer] = useState(null);
    const [myId, setMyId] = useState('');

    useEffect(() => {
        // Initialize PeerJS
        // using the default public PeerServer from PeerJS for quick setup
        const newPeer = new Peer(undefined, {
            config: {
                iceServers: [
                    { urls: 'stun:stun.l.google.com:19302' },
                    { urls: 'stun:stun1.l.google.com:19302' }
                ]
            }
        });

        newPeer.on('open', (id) => {
            console.log('Peer connection open with ID:', id);
            setMyId(id);
        });

        newPeer.on('error', (err) => {
            console.error('Peer connection error:', err);
        });

        setPeer(newPeer);

        return () => {
            newPeer.destroy();
        };
    }, []);

    return (
        <PeerContext.Provider value={{ peer, myId }}>
            {children}
        </PeerContext.Provider>
    );
};
