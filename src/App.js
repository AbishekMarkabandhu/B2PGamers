import React, { useState, useEffect, useRef } from 'react';
import { Gamepad2, ArrowLeft, RefreshCw, Info, Shield, Calendar, Users, Brain, Zap } from 'lucide-react';

// --- 1. DIZOO (LUDO RACE) ---
const Dizoo = () => {
  const [pos, setPos] = useState({ me: 0, bot: 0 });
  const [turn, setTurn] = useState('me');
  const [dice, setDice] = useState(0);
  const roll = () => {
    if (turn !== 'me' || pos.me >= 20 || pos.bot >= 20) return;
    const d = Math.floor(Math.random() * 6) + 1;
    setDice(d);
    setPos(p => ({ ...p, me: Math.min(p.me + d, 20) }));
    setTurn('bot');
  };
  useEffect(() => {
    if (turn === 'bot' && pos.me < 20 && pos.bot < 20) {
      setTimeout(() => {
        const d = Math.floor(Math.random() * 6) + 1;
        setDice(d);
        setPos(p => ({ ...p, bot: Math.min(p.bot + d, 20) }));
        setTurn('me');
      }, 1000);
    }
  }, [turn, pos]);
  return (
    <div className="flex flex-col items-center p-8 bg-slate-900 rounded-[2rem] border border-slate-800 w-80">
      <div className="flex justify-between w-full mb-6 text-center">
        <div><p className="text-[10px] text-sky-500 font-black">YOU</p><p className="text-2xl font-bold">{pos.me}/20</p></div>
        <div><p className="text-[10px] text-rose-500 font-black">BOT</p><p className="text-2xl font-bold">{pos.bot}/20</p></div>
      </div>
      <div className="text-7xl mb-8 animate-bounce">{dice || '🎲'}</div>
      <button onClick={roll} disabled={turn === 'bot'} className="bg-sky-500 text-slate-900 px-8 py-3 rounded-xl font-black disabled:opacity-50">ROLL</button>
    </div>
  );
};

// --- 2. BLOCK PUZZLE (JEWEL STYLE) ---
const Blocks = () => {
  const [grid, setGrid] = useState(Array(25).fill(null));
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-yellow-500', 'bg-green-500', 'bg-purple-500'];
  const place = (i) => {
    if(grid[i]) return;
    const newGrid = [...grid];
    newGrid[i] = colors[Math.floor(Math.random()*colors.length)];
    setGrid(newGrid);
  };
  return (
    <div className="grid grid-cols-5 gap-2 p-4 bg-slate-900 rounded-2xl">
      {grid.map((c, i) => <div key={i} onClick={()=>place(i)} className={`h-12 w-12 rounded-lg border border-white/5 ${c || 'bg-slate-800 hover:bg-slate-700'}`} />)}
    </div>
  );
};

// --- 3. RETRO SNAKE (ROUNDED BODY) ---
const Snake = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; const ctx = canvas.getContext('2d');
    let snake = [{x:10, y:10}, {x:10, y:11}]; let dir = {x:0, y:-1}; let food = {x:5, y:5};
    const loop = setInterval(() => {
      const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
      if(head.x<0||head.x>=20||head.y<0||head.y>=20) return;
      snake.unshift(head);
      if(head.x===food.x && head.y===food.y) food={x:Math.floor(Math.random()*20), y:Math.floor(Math.random()*20)};
      else snake.pop();
      ctx.fillStyle='#020617'; ctx.fillRect(0,0,400,400);
      ctx.fillStyle='#fb7185'; ctx.beginPath(); ctx.arc(food.x*20+10, food.y*20+10, 8, 0, Math.PI*2); ctx.fill();
      snake.forEach((s, i) => {
        ctx.fillStyle = i===0 ? '#38bdf8' : '#0ea5e9';
        ctx.beginPath(); ctx.roundRect(s.x*20, s.y*20, 18, 18, 5); ctx.fill();
      });
    }, 150);
    const keys = (e) => {
      if(e.key==='ArrowUp') dir={x:0, y:-1}; if(e.key==='ArrowDown') dir={x:0, y:1};
      if(e.key==='ArrowLeft') dir={x:-1, y:0}; if(e.key==='ArrowRight') dir={x:1, y:0};
    };
    window.addEventListener('keydown', keys);
    return () => { clearInterval(loop); window.removeEventListener('keydown', keys); };
  }, []);
  return <canvas ref={canvasRef} width="400" height="400" className="bg-slate-950 border-4 border-slate-800 rounded-3xl" />;
};

// --- 4. HAND CRICKET (GESTURES) ---
const HandCricket = () => {
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("Batting!");
  const gestures = ["☝️", "✌️", "🤟", "🍀", "✋", "👍"];
  const play = (val) => {
    const bot = Math.floor(Math.random()*6)+1;
    if(val === bot) { setMsg("OUT! Score: " + score); }
    else { setScore(s => s + val); setMsg(`Bot chose ${gestures[bot-1]}`); }
  };
  return (
    <div className="text-center p-8 bg-slate-900 rounded-3xl border border-slate-800">
      <div className="text-4xl font-black text-sky-500 mb-2">{score}</div>
      <div className="text-sm text-slate-400 mb-6">{msg}</div>
      <div className="flex gap-2">
        {gestures.map((g, i) => <button key={i} onClick={()=>play(i+1)} className="text-3xl p-3 bg-slate-800 rounded-xl hover:bg-sky-500">{g}</button>)}
      </div>
    </div>
  );
};

// --- 5. STONE PAPER SCISSORS ---
const RPS = () => {
  const [res, setRes] = useState("Choose Move");
  const items = [{n:'Stone', i:'🪨'}, {n:'Paper', i:'📄'}, {n:'Scissors', i:'✂️'}];
  const play = (u) => {
    const b = items[Math.floor(Math.random()*3)];
    if(u.n === b.n) setRes("Draw!");
    else if((u.n==='Stone'&&b.n==='Scissors')||(u.n==='Paper'&&b.n==='Stone')||(u.n==='Scissors'&&b.n==='Paper')) setRes("You Win!");
    else setRes("Bot Wins!");
  };
  return (
    <div className="text-center">
      <div className="text-2xl font-bold mb-8 text-sky-400">{res}</div>
      <div className="flex gap-4">
        {items.map(i => <button key={i.n} onClick={()=>play(i)} className="text-5xl p-6 bg-slate-800 rounded-2xl hover:bg-sky-500">{i.i}</button>)}
      </div>
    </div>
  );
};

// --- 6. BRAIN PUZZLE (MEMORY FLIP) ---
const BrainPuzzle = () => {
  const icons = ['🔥', '⭐', '🌈', '💎', '🍎', '👻', '🍀', '🍕'];
  const [cards, setCards] = useState([...icons, ...icons].sort(() => Math.random() - 0.5));
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const click = (i) => {
    if (flipped.length === 2 || solved.includes(i) || flipped.includes(i)) return;
    const newFlipped = [...flipped, i];
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) setSolved(s => [...s, ...newFlipped]);
      setTimeout(() => setFlipped([]), 800);
    }
  };
  return (
    <div className="grid grid-cols-4 gap-3">
      {cards.map((c, i) => (
        <div key={i} onClick={() => click(i)} className={`h-16 w-16 flex items-center justify-center text-2xl rounded-xl cursor-pointer transition-all ${flipped.includes(i) || solved.includes(i) ? 'bg-sky-500' : 'bg-slate-800'}`}>
          {flipped.includes(i) || solved.includes(i) ? c : '?'}
        </div>
      ))}
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [view, setView] = useState('home');
  const [activeGame, setActiveGame] = useState(null);
  const [resetKey, setResetKey] = useState(0);

  const games = [
    { id: 'dizoo', name: 'DIZOO', icon: '🎲', color: 'border-orange-500' },
    { id: 'blocks', name: 'Block Puzzle', icon: '🧱', color: 'border-yellow-500' },
    { id: 'snake', name: 'Retro Snake', icon: '🐍', color: 'border-green-500' },
    { id: 'cricket', name: 'Hand Cricket', icon: '🏏', color: 'border-blue-500' },
    { id: 'rps', name: 'RPS Bot', icon: '✂️', color: 'border-rose-500' },
    { id: 'brain', name: 'Brain Puzzle', icon: '🧠', color: 'border-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans">
      <nav className="p-6 border-b border-slate-800 flex justify-between items-center bg-[#020617]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => {setView('home'); setActiveGame(null)}}>
          <div className="bg-sky-500 p-2 rounded-lg"><Gamepad2 className="text-white" /></div>
          <h1 className="text-2xl font-black tracking-tighter">B2P<span className="text-sky-500">Gamers</span></h1>
        </div>
        <div className="flex gap-6 text-sm font-bold uppercase tracking-widest">
          <button onClick={() => setView('home')} className="hover:text-sky-500">Games</button>
          <button onClick={() => setView('about')} className="hover:text-sky-400">About</button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        {view === 'home' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {games.map(g => (
              <div key={g.id} onClick={() => {setActiveGame(g.id); setView('game')}} className={`bg-slate-900/50 p-8 rounded-[2.5rem] border ${g.color} border-opacity-20 hover:border-opacity-100 transition-all cursor-pointer group`}>
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{g.icon}</div>
                <h3 className="text-xl font-black">{g.name}</h3>
                <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest">Tap to Play</p>
              </div>
            ))}
          </div>
        )}

        {view === 'game' && (
          <div className="flex flex-col items-center mt-10">
            <div className="flex gap-4 mb-10">
              <button onClick={() => setView('home')} className="bg-slate-800 hover:bg-slate-700 px-6 py-2 rounded-full font-bold flex items-center gap-2 text-sm transition-all"><ArrowLeft size={16}/> Home</button>
              <button onClick={() => setResetKey(k => k + 1)} className="bg-sky-500 hover:bg-sky-400 text-slate-900 px-6 py-2 rounded-full font-bold flex items-center gap-2 text-sm transition-all"><RefreshCw size={16}/> Play Again</button>
            </div>
            <div key={resetKey} className="animate-in zoom-in duration-300">
              {activeGame === 'dizoo' && <Dizoo />}
              {activeGame === 'blocks' && <Blocks />}
              {activeGame === 'snake' && <Snake />}
              {activeGame === 'cricket' && <HandCricket />}
              {activeGame === 'rps' && <RPS />}
              {activeGame === 'brain' && <BrainPuzzle />}
            </div>
          </div>
        )}

        {view === 'about' && (
          <div className="max-w-2xl mx-auto mt-12 bg-slate-900 p-12 rounded-[3rem] border border-slate-800 relative overflow-hidden">
            <h2 className="text-4xl font-black mb-8 italic">B2P<span className="text-sky-500">Gamers</span></h2>
            <div className="space-y-6 text-slate-300">
              <div><p className="text-sky-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Company</p><p className="text-xl font-bold">Beginners to Professionals Gamers</p></div>
              <div><p className="text-sky-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Founders</p><p className="text-xl font-bold">Abishek Markabandhu & Ravi Shankar Saravanan</p></div>
              <div><p className="text-sky-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Launched</p><p className="text-xl font-bold">{new Date().toLocaleString()}</p></div>
            </div>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 w-full p-6 text-center border-t border-slate-900 bg-[#020617] z-40">
        <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.5em]">© {new Date().getFullYear()} B2PGamers • Professional Play</p>
      </footer>
    </div>
  );
}