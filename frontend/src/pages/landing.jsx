import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const fullText = 'Welcome to StreamDSA — where we solve the real problem of video buffering using Data Structures.';

export default function Landing({ onEnter }) {
    const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let i = 0;
    setTypedText('');
    const t = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(t);
    }, 38);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: `url('/deadpool.jpg') center center / cover no-repeat fixed`,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      position: 'relative'
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.65)' }} />

      <div className="fadeIn" style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '800px', padding: '40px' }}>
        
        <div style={{ fontSize: '14px', color: '#ff4444', letterSpacing: '4px', marginBottom: '16px', fontWeight: 'bold' }}>
          COMSATS UNIVERSITY ISLAMABAD — ABBOTTABAD CAMPUS
        </div>

        <h1 style={{ fontSize: '72px', fontWeight: '900', color: '#fff', margin: '0 0 8px', lineHeight: 1 }}>
          Stream<span style={{ color: '#ff4444' }}>DSA</span>
        </h1>

        <div style={{ fontSize: '13px', color: '#888', letterSpacing: '2px', marginBottom: '24px' }}>
          DATA STRUCTURES & ALGORITHMS — SEMESTER V
        </div>

        <div style={{ fontSize: '18px', color: '#ccc', marginBottom: '40px', minHeight: '56px', lineHeight: 1.6 }}>
          {typedText}
          <span className="blink" style={{ color: '#ff4444' }}>|</span>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '48px', flexWrap: 'wrap' }}>
          {[
            '📦 Circular Queue',
            '📊 Linear Array',
            '⚡ O(1) vs O(N)',
            '🎵 Live Video Demo',
            '🔁 Real Buffering Problem'
          ].map((f, i) => (
            <div key={i} style={{
              background: 'rgba(255,68,68,0.12)',
              border: '1px solid rgba(255,68,68,0.5)',
              borderRadius: '20px', padding: '8px 16px',
              color: '#fff', fontSize: '13px'
            }}>{f}</div>
          ))}
        </div>

        <button onClick={() => navigate('/login')} className="btn-red glow" style={{
          borderRadius: '50px', padding: '18px 56px', fontSize: '20px'
        }}>
          Enter the Lab →
        </button>

        <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}>
          {[
            { icon: '🧠', title: 'Real Problem', desc: 'Videos stop when buffer runs out of space' },
            { icon: '⚙️', title: 'DSA Solution', desc: 'Circular Queue wraps memory — zero waste' },
            { icon: '📺', title: 'Live Proof', desc: 'Watch both systems side by side in real time' },
          ].map((c, i) => (
            <div key={i} className="glass" style={{ padding: '20px', borderRadius: '12px' }}>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{c.icon}</div>
              <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '4px', fontSize: '14px' }}>{c.title}</div>
              <div style={{ color: '#888', fontSize: '12px' }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}