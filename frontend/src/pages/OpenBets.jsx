import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function OpenBets() {
  const [bets, setBets] = useState([]);
  const [takerStake, setTakerStake] = useState({});
  const taker = 'demo_taker_wallet';

  useEffect(() => {
    axios.get('http://localhost:4000/bets')
      .then(res => setBets(res.data))
      .catch(console.error);
  }, []);

  async function acceptBet(betId) {
    const stake = takerStake[betId];
    if (!stake || isNaN(stake) || stake <= 0) {
      alert('Enter a valid stake to accept.');
      return;
    }
    try {
      await axios.post(`http://localhost:4000/bets/${betId}/accept`, {
        taker,
        takerStake: Number(stake)
      });
      alert('Bet accepted!');
      setBets(bets.map(b => b.id === betId ? {...b, taker, takerStake: Number(stake), status:'matched'} : b));
      setTakerStake({...takerStake, [betId]: ''});
    } catch (err) {
      console.error(err);
      alert('Error accepting bet');
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Open Bets</h2>
      {bets.length === 0 && <p>No bets yet.</p>}
      <ul>
        {bets.map(bet => (
          <li key={bet.id} className="border p-3 rounded mb-3">
            <div>Match ID: {bet.matchId}</div>
            <div>Proposer: {bet.proposer} - Stake: ${bet.proposerStake}</div>
            <div>Status: {bet.status}</div>
            {bet.status === 'open' && (
              <>
                <input
                  type="number"
                  min="1"
                  placeholder="Your stake"
                  value={takerStake[bet.id] || ''}
                  onChange={e => setTakerStake({...takerStake, [bet.id]: e.target.value})}
                  className="border p-1 mr-2 rounded"
                />
                <button
                  onClick={() => acceptBet(bet.id)}
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Accept Bet
                </button>
              </>
            )}
            {bet.status === 'matched' && <div>Matched with {bet.taker} - Stake: ${bet.takerStake}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
