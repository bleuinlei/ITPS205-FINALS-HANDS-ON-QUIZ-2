import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  return (
    <div className="container">
      <div className="weather-card">
        <div className="app-branding">
          <h1 className="brand-title-large">COUNTER APPLICATION</h1>
        </div>

        <div className="main-content">
          <div className="temp-container">
            <h1 className="main-temp">{count}</h1>
            <p className="description">Current Count</p>
          </div>

          {count >= 5 && (
            <div className="status-container" style={{ marginBottom: '20px' }}>
              <p className="msg" style={{ color: '#00ffcc', textShadow: '0 0 10px rgba(0, 255, 204, 0.4)' }}>
                Goal Reached!
              </p>
            </div>
          )}

          <div className="detail-chips" style={{ marginBottom: '30px' }}>
            <button onClick={() => setCount(count + 1)} className="chip-btn">Increase</button>
            <button onClick={() => setCount(count - 1)} className="chip-btn">Decrease</button>
            <button onClick={() => setCount(0)} className="chip-btn reset">Reset</button>
          </div>

          <div className="search-box">
            <div className="search-inner">
              <input 
                type="text" 
                placeholder="Type your message..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-item" style={{ gridColumn: 'span 3' }}>
              <span>Live Message</span>
              <strong style={{ fontSize: '16px', marginTop: '5px', color: '#a7b8fe' }}>
                {message || "..."}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;