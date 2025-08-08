const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const MLB_TEAMS = [
  "Yankees", "Red Sox", "Dodgers", "Cubs", "Astros", "Mets", "Giants", "Phillies"
];

function generateMockMLBGames() {
  const games = [];
  const today = new Date();
  today.setHours(0,0,0,0);
  for(let i=0; i<4; i++) {
    const startTime = new Date(today.getTime() + i*2*60*60*1000).toISOString();
    games.push({
      id: `mlb-${i+1}`,
      league: 'MLB',
      home: MLB_TEAMS[i*2 % MLB_TEAMS.length],
      away: MLB_TEAMS[(i*2+1) % MLB_TEAMS.length],
      start: startTime,
      odds: {
        home: 1.8 + Math.random()*0.4,
        away: 1.8 + Math.random()*0.4
      }
    });
  }
  return games;
}

let matches = generateMockMLBGames();

let bets = [];

app.get('/matches', (req, res) => {
  res.json(matches);
});

app.get('/bets', (req, res) => {
  res.json(bets);
});

app.post('/bets', (req, res) => {
  const { matchId, proposer, proposerStake } = req.body;
  if (!matchId || !proposer || !proposerStake) return res.status(400).json({error:'Missing data'});
  const newBet = {
    id: `bet_${Date.now()}`,
    matchId,
    proposer,
    proposerStake,
    taker: null,
    takerStake: null,
    status: 'open',
    winner: null
  };
  bets.push(newBet);
  res.json(newBet);
});

app.post('/bets/:id/accept', (req, res) => {
  const { id } = req.params;
  const { taker, takerStake } = req.body;
  const bet = bets.find(b => b.id === id);
  if (!bet) return res.status(404).json({ error: 'Bet not found' });
  if (bet.status !== 'open') return res.status(400).json({ error: 'Bet not open' });
  bet.taker = taker;
  bet.takerStake = takerStake;
  bet.status = 'matched';
  res.json(bet);
});

app.listen(4000, () => {
  console.log('Backend server listening on http://localhost:4000');
});
