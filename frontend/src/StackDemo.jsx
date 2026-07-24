import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function StackDemo() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [stack, setStack] = useState([]);
  const [currentPos, setCurrentPos] = useState(0);
  const [log, setLog] = useState([]);

  const seek = () => {
    const newPos = Math.floor(Math.random() * 175 + 5);
    setStack(prev => [...prev, currentPos]);
    setCurrentPos(newPos);
    if (videoRef.current) {
      videoRef.current.currentTime = newPos;
      videoRef.current.play();
    }
    setLog(p => [`Seeked to ${newPos}s - pushed ${currentPos}s onto stack. Size: ${stack.length + 1}. O(1) push.`, ...p.slice(0, 9)]);
  };

  const goBack = () => {
    if (stack.length === 0) {
      setLog(p => ['Stack empty - no history to go back to.', ...p.slice(0, 9)]);
      return;
    }
    const prev = stack[stack.length - 1];
    setStack(p => p.slice(0, -1));
    setCurrentPos(prev);
    if (videoRef.current) {
      videoRef.current.currentTime = prev;
      videoRef.current.play();
    }
    setLog(p => [`Back to ${prev}s - popped top of stack. Size: ${stack.length - 1}. O(1) pop.`, ...p.slice(0, 9)]);
  };

  const reset = () => {
    setStack([]);
    setCurrentPos(0);
    if (videoRef.current) videoRef.current.currentTime = 0;
    setLog(p => ['Reset - stack cleared.', ...p.slice(0, 9)]);
  };

  return (
    <div style={{ minHeight: '100vh', background: `url('/bkgrnd.jpg') center/cover fixed`, fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ minHeight: '100vh', background: 'rgba(5,10,20,0.9)' }}>
        <div style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(0,255,136,0.3)', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#fff' }}>Stream<span style={{ color: '#ff4444' }}>DSA</span></div>
          <div style={{ color: '#00ff88', fontSize: '13px', fontWeight: 'bold' }}>Stack Demo</div>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: '1px solid #888', color: '#888', borderRadius: '8px', padding: '6px 16px', cursor: 'pointer', fontSize: '13px' }}>Back</button>
        </div>

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 32px' }}>

          <div style={{ background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.3)', borderRadius: '16px', padding: '24px', marginBottom: '32px' }}>
            <div style={{ fontSize: '13px', color: '#00ff88', letterSpacing: '2px', marginBottom: '8px' }}>REAL PROBLEM SOLVED</div>
            <h2 style={{ color: '#fff', fontSize: '24px', marginBottom: '12px' }}>Stack - Seek History Tracker</h2>
            <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '14px' }}>
              Seeking forward loses your previous position. A Stack (LIFO) pushes your current position before every seek.
              Pressing Back pops the stack and returns you exactly where you were. Push and pop are O(1).
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>

            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: '16px', overflow: 'hidden' }}>
              <video ref={videoRef} src="/faasle.mp4" controls style={{ width: '100%', display: 'block' }} />
              <div style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Current Position</div>
                <div style={{ fontSize: '36px', fontWeight: '900', color: '#00ff88' }}>{currentPos}s</div>
                <div style={{ fontSize: '12px', color: '#555' }}>Stack depth: {stack.length}</div>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: '16px', padding: '24px' }}>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>Stack (top to bottom)</div>
              <div style={{ minHeight: '200px', display: 'flex', flexDirection: 'column-reverse', gap: '6px', marginBottom: '16px' }}>
                {stack.length === 0 && <div style={{ color: '#444', fontSize: '12px' }}>Stack empty</div>}
                {stack.map((pos, i) => (
                  <div key={i} style={{
                    padding: '10px 16px', borderRadius: '8px',
                    background: i === stack.length - 1 ? 'rgba(0,255,136,0.2)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${i === stack.length - 1 ? '#00ff88' : 'rgba(255,255,255,0.08)'}`,
                    color: i === stack.length - 1 ? '#00ff88' : '#888',
                    fontSize: '13px', display: 'flex', justifyContent: 'space-between'
                  }}>
                    <span>{pos}s</span>
                    {i === stack.length - 1 && <span style={{ fontSize: '11px' }}>TOP</span>}
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '2px solid rgba(0,255,136,0.3)', paddingTop: '12px', textAlign: 'center', color: '#555', fontSize: '12px' }}>
                BASE
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
            {[
              { label: 'Random Seek', action: seek, color: '#00ff88' },
              { label: 'Go Back', action: goBack, color: '#0088ff' },
              { label: 'Reset', action: reset, color: '#555' },
            ].map((b, i) => (
              <button key={i} onClick={b.action} style={{
                background: b.color, color: '#fff', border: 'none',
                borderRadius: '8px', padding: '12px 24px',
                cursor: 'pointer', fontSize: '14px', fontWeight: 'bold'
              }}>{b.label}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '24px' }}>
            {[
              { label: 'Stack Size', value: `${stack.length}`, color: '#00ff88' },
              { label: 'Push (seek)', value: 'O(1)', color: '#0f0' },
              { label: 'Pop (back)', value: 'O(1)', color: '#0f0' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 'bold', color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(0,255,136,0.1)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ color: '#888', fontSize: '13px', marginBottom: '10px' }}>Seek Log</div>
            {log.length === 0 && <div style={{ color: '#444', fontSize: '12px' }}>Press Random Seek to begin...</div>}
            {log.map((l, i) => (
              <div key={i} style={{ fontSize: '12px', padding: '4px 0', borderBottom: '1px solid #111', color: i === 0 ? '#00ff88' : '#555', opacity: 1 - i * 0.08 }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}