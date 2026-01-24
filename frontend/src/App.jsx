import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import { PeerProvider, usePeer } from './context/PeerContext';
import PhysicsCanvas from './components/PhysicsCanvas';
import './App.css';

import AvatarEditor from './ui/AvatarEditor';
import Landing from './ui/Landing';
import Dashboard from './ui/Dashboard';
import Calendar from './ui/Calender';
import Badges from './ui/Badges';
import Leaderboard from './ui/LeaderBoard';
import SessionBooking from './ui/SessionBooking';
import AchievementPageGallery from './ui/AchievementPageGallary';
import OnlinePartner from './ui/OnlinePartners';
import PartnerMatchingArena from './ui/PatnerMatchingArena';
import VideoRoom from './ui/VideoRoom';
import AvatarOwned from './ui/AvatarOwned';

function App() {
  return (
    <Router>
      <PeerProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/calendar" element={<Calendar />} />
          {/* <Route path="/badges" element={<Badges />} /> */}
          <Route path="/achievement" element={<AchievementPageGallery />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/sessionbooking" element={<SessionBooking />} />
          <Route path="/onlinepartner" element={<OnlinePartner />} />
          <Route path="/partnermatchingarena" element={<PartnerMatchingArena />} />

          <Route path="/room/:roomId" element={<VideoRoom />} />
          <Route path="/room" element={<VideoRoom />} />
          <Route path="/avatar" element={<AvatarEditor />} />
          <Route path="/avatarowned" element={<AvatarOwned />} />
        </Routes>
      </PeerProvider>
    </Router>
  );
}

export default App;
