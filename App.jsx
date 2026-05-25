import { useState } from 'react';

export default function FFSensitivityGenerator() {
  const [game, setGame] = useState('Free Fire');
  const [phone, setPhone] = useState('4GB RAM Phone');
  const [dpi, setDpi] = useState('600');

  const generateSensitivity = () => {
    const base = parseInt(dpi) || 600;

    let boost = 0;

    if (phone === '8GB RAM Phone') boost += 15;
    if (phone === 'iPhone') boost += 20;
    if (phone === 'Low End Android') boost -= 15;

    if (game === 'Free Fire MAX') boost += 10;

    return {
      General: Math.min(200, Math.floor(base / 3 + 20 + boost)),
      RedDot: Math.min(200, Math.floor(base / 3 + 5 + boost)),
      Scope2x: Math.min(200, Math.floor(base / 4 + 20 + boost)),
      Scope4x: Math.min(200, Math.floor(base / 5 + 25 + boost)),
      Sniper: Math.min(200, Math.floor(base / 6 + 10 + boost)),
      FreeLook: Math.min(200, Math.floor(base / 4 + boost)),
    };
  };

  const sensitivities = generateSensitivity();
  const qrCode = 'https://files.catbox.moe/7l9x9w.jpg';
  const paymentLink = 'https://files.catbox.moe/7l9x9w.jpg';

  const phones = [
    '4GB RAM Phone',
    '6GB RAM Phone',
    '8GB RAM Phone',
    'iPhone',
    'Low End Android',
  ];

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="bg-zinc-900 rounded-3xl shadow-2xl p-8 w-full max-w-md border border-zinc-700">
        <h1 className="text-3xl font-bold text-center mb-2">
          FF MAX Sensitivity Generator
        </h1>

        <p className="text-zinc-400 text-center mb-6">
          Free Fire / FF MAX custom settings tool 🎮
        </p>

        <div className="space-y-4 mb-5">
          <div>
            <label>Select Game</label>
            <select value={game} onChange={(e) => setGame(e.target.value)}>
              <option>Free Fire</option>
              <option>Free Fire MAX</option>
            </select>
          </div>

          <div>
            <label>Select Phone Type</label>
            <select value={phone} onChange={(e) => setPhone(e.target.value)}>
              {phones.map((phone) => (
                <option key={phone}>{phone}</option>
              ))}
            </select>
          </div>

          <div>
            <label>DPI Value</label>
            <input
              value={dpi}
              onChange={(e) => setDpi(e.target.value)}
              type="number"
              placeholder="Enter DPI"
            />
          </div>
        </div>

        <div>
          {Object.entries(sensitivities).map(([key, value]) => (
            <div key={key}>
              <span>{key}</span> : <span>{value}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <a href={paymentLink} target="_blank" rel="noopener noreferrer">
            <img
              src={qrCode}
              alt="Payment"
              style={{ width: '250px', borderRadius: '20px' }}
            />
            <p>Buy VIP Panel - ₹50</p>
          </a>
        </div>
      </div>
    </div>
  );
}
