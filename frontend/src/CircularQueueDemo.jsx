import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect, useRef } from 'react';

function CircularQueueDemo() {
  const navigate = useNavigate();
  const [log, setLog] = useState([]);
  const [producing, setProducing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const autoRef = useRef(null);
  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const frameIdRef = useRef(1);

  const [circBuffer, setCircBuffer] = useState(Array(10).fill(null));
  const [linBuffer, setLinBuffer] = useState(Array(10).fill(null));
  const [producer, setProducer] = useState(0);
  const [consumer, setConsumer] = useState(0);
  const [linWrite, setLinWrite] = useState(0);
  const [linFull, setLinFull] = useState(false);

  const produce = () => {
    const t = videoBRef.current ? Math.floor(videoBRef.current.currentTime) : 0;
    const fid = frameIdRef.current++;

    // CIRCULAR: always O(1) - overwrites via modulo, never truly "full" in a blocking sense
    setCircBuffer(prev => {
      const copy = [...prev];
      copy[producer] = { fid, t };
      return copy;
    });
    const nextProducer = (producer + 1) % 10;
    setProducer(nextProducer);

    // LINEAR: O(N) - writes sequentially, once index 9 is hit it's FULL (must shift/reset to free space)
    setLinBuffer(prev => {
      if (linWrite >= 10) return prev; // full, frame dropped
      const copy = [...prev];
      copy[linWrite] = { fid, t };
      return copy;
    });
    if (linWrite < 10) {
      const nextWrite = linWrite + 1;
      setLinWrite(nextWrite);
      if (nextWrite >= 10) setLinFull(true);
    }

    setLog(p => [{
      text: `▲ Frame #${fid} @ ${t}s | Circular slot ${producer}→wrapped | Linear ${linWrite < 10 ? `slot ${linWrite}` : '⚠️ DROPPED (array full)'}`,
      type: linWrite >= 10 ? 'warn' : 'info'
    }, ...p.slice(0, 14)]);
  };

  const consume = () => {
    const frame = circBuffer[consumer];
    if (!frame) {
      setLog(p => [{ text: `⏸ BUFFERING... circular slot ${consumer} empty`, type: 'error' }, ...p.slice(0, 14)]);
      return;
    }
    if (videoBRef.current) {
      videoBRef.current.currentTime = frame.t;
      videoBRef.current.play();
    }
    setCircBuffer(prev => {
      const copy = [...prev];
      copy[consumer] = null;
      return copy;
    });
    setConsumer(c => (c + 1) % 10);
    setLog(p => [{ text: `▶ Playing Frame #${frame.fid} @ ${frame.t}s — circular slot ${consumer} freed (O(1))`, type: 'success' }, ...p.slice(0, 14)]);
  };

  const reset = () => {
    setCircBuffer(Array(10).fill(null));
    setLinBuffer(Array(10).fill(null));
    setProducer(0); setConsumer(0); setLinWrite(0); setLinFull(false);
    frameIdRef.current = 1;
    setLog([]); setProducing(false); setPlaying(false);
    clearInterval(autoRef.current);
    if (videoARef.current) videoARef.current.currentTime = 0;
    if (videoBRef.current) videoBRef.current.currentTime = 0;
  };

  const toggleAuto = (type) => {
    clearInterval(autoRef.current);
    if (type === 'produce' && !producing) {
      setProducing(true); setPlaying(false);
      autoRef.current = setInterval(produce, 800);
    } else if (type === 'play' && !playing) {
      setPlaying(true); setProducing(false);
      autoRef.current = setInterval(consume, 1000);
    } else { setProducing(false); setPlaying(false); }
  };

  useEffect(() => () => clearInterval(autoRef.current), []);

  const circSize = circBuffer.filter(Boolean).length;
  const linSize = linBuffer.filter(Boolean).length;

  return (
    <div style={{ minHeight: '100vh', background: `url('/bkgrnd.jpg') center/cover fixed` }}>
      <div style={{ minHeight: '100vh', background: 'rgba(5,10,20,0.88)' }}>

        <div style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,68,68,0.2)', padding: '12px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#fff' }}>Stream<span style={{ color: '#ff4444' }}>DSA</span></div>
          <div style={{ color: '#888', fontSize: '13px' }}>DSA — COMSATS Abbottabad</div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: '1px solid #888', color: '#888', borderRadius: '8px', padding: '6px 16px', cursor: 'pointer', fontSize: '13px', marginRight: '8px' }}>← Back</button>
            <button onClick={() => { clearInterval(autoRef.current); localStorage.removeItem('loggedIn'); navigate('/landing'); }} style={{ borderRadius: '8px', padding: '6px 16px', fontSize: '13px', border: '1px solid #ff4444', color: '#ff4444', background: 'transparent', cursor: 'pointer' }}>Logout</button>
          </div>
        </div>

        <div style={{ padding: '24px 32px' }}>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {[
              { label: '+ Load Frame', action: produce, active: false },
              { label: producing ? '⏹ Stop Load' : '⚡ Auto-Load', action: () => toggleAuto('produce'), active: producing },
              { label: '▶ Play Frame', action: consume, active: false },
              { label: playing ? '⏹ Stop Play' : '▶▶ Auto-Play', action: () => toggleAuto('play'), active: playing },
              { label: '↺ Reset', action: reset, active: false },
            ].map((b, i) => (
              <button key={i} onClick={b.action} style={{ borderRadius: '8px', padding: '10px 20px', fontSize: '13px', background: b.active ? '#ff4444' : '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>{b.label}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>

            {/* PLAYER B - CIRCULAR */}
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,255,100,0.3)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ position: 'relative', background: '#000' }}>
                <video ref={videoBRef} src="/faasle.mp4" style={{ width: '100%', display: 'block' }} controls />
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ color: '#0f0', fontWeight: 'bold', marginBottom: '4px' }}>✅ Player B — Circular Queue</div>
                <div style={{ color: '#888', fontSize: '12px', marginBottom: '10px' }}>O(1) — pointer wrapping via modulo, never blocks</div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                  {circBuffer.map((slot, i) => (
                    <div key={i} style={{ flex: 1, height: '28px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#fff',
                      background: i === producer ? '#4af' : i === consumer ? '#fa4' : slot ? '#ff4444' : '#333' }}>{slot ? slot.t + 's' : ''}</div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#4af' }}>■ Write:{producer}</span>
                  <span style={{ color: '#fa4' }}>■ Read:{consumer}</span>
                  <span style={{ color: '#0f0' }}>{circSize}/10</span>
                  <span style={{ color: '#0f0' }}>READY</span>
                </div>
              </div>
            </div>

            {/* PLAYER A - LINEAR */}
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,68,68,0.2)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ position: 'relative', background: '#000' }}>
                <video ref={videoARef} src="/faasle.mp4" style={{ width: '100%', display: 'block', filter: linFull ? 'blur(3px) brightness(0.3)' : 'none' }} controls />
                {linFull && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                    <div style={{ fontSize: '48px' }}>⏸</div>
                    <div style={{ color: '#ff4444', fontWeight: 'bold', fontSize: '18px' }}>BUFFERING...</div>
                    <div style={{ color: '#ccc', fontSize: '12px' }}>Linear array full. Frames dropped.</div>
                  </div>
                )}
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ color: '#ff4444', fontWeight: 'bold', marginBottom: '4px' }}>❌ Player A — Linear Array</div>
                <div style={{ color: '#888', fontSize: '12px', marginBottom: '10px' }}>O(N) — fixed slots, fills up, drops new frames</div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                  {linBuffer.map((slot, i) => (
                    <div key={i} style={{ flex: 1, height: '28px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#fff',
                      background: slot ? (linFull ? '#ff4444' : '#888') : '#333' }}>{slot ? slot.t + 's' : ''}</div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#888' }}>
                  <span>Write:{linWrite}</span>
                  <span>Read:0(fixed)</span>
                  <span>{linSize}/10</span>
                  <span style={{ color: linFull ? '#f44' : '#888' }}>{linFull ? '⚠️ FULL' : 'OK'}</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '24px' }}>
            {[
              { label: 'Circular Queue', value: 'O(1)', sub: 'produce & consume', color: '#0f0' },
              { label: 'Linear Array', value: 'O(N)', sub: 'fills & drops frames', color: '#f44' },
              { label: 'Pointer Wrap', value: `(${producer}+1)%10`, sub: 'modulo arithmetic', color: '#4af' },
              { label: 'Memory', value: 'Bounded', sub: '10-slot window', color: '#fa4' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 'bold', color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '11px', color: '#555' }}>{s.sub}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ color: '#888', fontSize: '13px', marginBottom: '10px' }}>📋 Event Log</div>
            {log.length === 0 && <div style={{ color: '#444', fontSize: '12px' }}>Press Load Frame to begin...</div>}
            {log.map((l, i) => (
              <div key={i} style={{ fontSize: '12px', padding: '4px 0', borderBottom: '1px solid #111',
                color: l.type === 'error' ? '#ff4444' : l.type === 'warn' ? '#ffaa00' : l.type === 'success' ? '#00ff88' : '#888',
                opacity: 1 - i * 0.05 }}>{l.text}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CircularQueueDemo;