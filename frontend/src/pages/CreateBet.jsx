import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function CreateBet() {
  const [matches, setMatches] = useState([]);
  const [form, setForm] = useState({ matchId: '', stake: '' });
  const [proposer, setProposer] = useState('demo_wallet');

  useEffect(() => {
    axios.get('http://localhost:4000/matches')
      .then(res => setMatches(res.data))
      .catch(console.error);
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!form.matchId || !form.stake) {
      alert('Please select a match and enter your stake.');
      return;
    }
    try {
      await axios.post('http://localhost:4000/bets', {
        matchId: form.matchId,
        proposer,
        proposerStake: Number(form.stake)
      });
      alert('Bet created! You can view it in Open Bets.');
      setForm({ matchId: '', stake: '' });
    } catch (err) {
      console.error(err);
      alert('Error creating bet');
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Create a Bet</h2>
      <form onSubmit={submit} className="space-y-4 max-w-md">
        <select
          value={form.matchId}
          onChange={e => setForm({ ...form, matchId: e.target.value })}
          className="w-full p-2 border rounded"
        >
          <option value="">Select a match</option>
          {matches.map(m => (
            <option key={m.id} value={m.id}>
              {m.away} @ {m.home} - {new Date(m.start).toLocaleTimeString()}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          placeholder="Your stake (e.g. 10)"
          value={form.stake}
          onChange={e => setForm({ ...form, stake: e.target.value })}
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Create Bet
        </button>
      </form>
    </div>
  );
}
