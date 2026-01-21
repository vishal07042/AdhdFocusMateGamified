import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import { PeerProvider, usePeer } from './context/PeerContext';
import PhysicsCanvas from './components/PhysicsCanvas';
import './App.css';

// Minimal Home Component
const Home = () => {
  return (
    <div>
      <h1>Video Conferencing App Setup</h1>
      <nav>
        <ul>
          <li><Link to="/room/123">Join Room 123</Link></li>
        </ul>
      </nav>
      <p>Basic routing and PeerJS setup functional.</p>
    </div>
  );
};

// Minimal Room Component
const Room = () => {
  const { roomId } = useParams();
  const { myId, peer } = usePeer();

  return (
    <div>
      <h1>Room: {roomId}</h1>
      <p>My Peer ID: {myId ? myId : 'Connecting...'}</p>
      <div style={{ marginTop: '20px' }}>
        <h2>Matter.js Canvas</h2>
        <PhysicsCanvas />
      </div>
    </div>
  );
};

import AvatarEditor from './ui/AvatarEditor';

function App() {
  return (
    <Router>
      <PeerProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/room/:roomId" element={<Room />} />
          <Route path="/avatar" element={<AvatarEditor />} />
        </Routes>
      </PeerProvider>
    </Router>
  );
}

export default App;
