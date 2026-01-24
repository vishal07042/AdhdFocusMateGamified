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

import { SignedIn, SignedOut, SignIn, RedirectToSignIn } from '@clerk/clerk-react';
import OnlineHeartbeat from './components/OnlineHeartbeat';

function App() {
  const ProtectedRoute = ({ children }) => (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut><RedirectToSignIn /></SignedOut>
    </>
  );

  return (
    <Router>
      <PeerProvider>
        <OnlineHeartbeat />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/landing" element={<Landing />} />
          <Route
            path="/sign-in/*"
            element={
              <div className="flex items-center justify-center h-screen bg-black">
                <SignIn routing="path" path="/sign-in" afterSignInUrl="/dashboard" />
              </div>
            }
          />

          {/* Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
          {/* <Route path="/badges" element={<ProtectedRoute><Badges /></ProtectedRoute>} /> */}
          <Route path="/achievement" element={<ProtectedRoute><AchievementPageGallery /></ProtectedRoute>} />
          <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
          <Route path="/sessionbooking" element={<ProtectedRoute><SessionBooking /></ProtectedRoute>} />
          <Route path="/onlinepartner" element={<ProtectedRoute><OnlinePartner /></ProtectedRoute>} />
          <Route path="/partnermatchingarena" element={<ProtectedRoute><PartnerMatchingArena /></ProtectedRoute>} />

          <Route path="/room/:roomId" element={<ProtectedRoute><VideoRoom /></ProtectedRoute>} />
          <Route path="/room" element={<ProtectedRoute><VideoRoom /></ProtectedRoute>} />
          <Route path="/avatar" element={<ProtectedRoute><AvatarEditor /></ProtectedRoute>} />
          <Route path="/avatarowned" element={<ProtectedRoute><AvatarOwned /></ProtectedRoute>} />
        </Routes>
      </PeerProvider>
    </Router>
  );
}

export default App;
