import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ConnectWallet from './components/ConnectWallet.jsx';
import Matches from './pages/Matches.jsx';
import CreateBet from './pages/CreateBet.jsx';
import OpenBets from './pages/OpenBets.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="max-w-3xl mx-auto p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">MLB P2P Bets Demo</h1>
          <ConnectWallet />
        </header>
        <nav className="mb-6 space-x-4">
          <Link to="/">Matches</Link>
          <Link to="/create">Create Bet</Link>
          <Link to="/open">Open Bets</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Matches />} />
          <Route path="/create" element={<CreateBet />} />
          <Route path="/open" element={<OpenBets />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
