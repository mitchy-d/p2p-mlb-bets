import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Matches() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/matches')
      .then(res => setMatches(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Today's MLB Matches</h2>
      <ul>
        {matches.map(m => (
          <li key={m.id} className="mb-3 border p-3 rounded">
            <div>{m.away} @ {m.home}</div>
            <div>Start: {new Date(m.start).toLocaleString()}</div>
            <div>Odds: {m.away} {m.odds.away.toFixed(2)} | {m.home} {m.odds.home.toFixed(2)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
