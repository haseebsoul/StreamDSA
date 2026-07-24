import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LinkedListDemo() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [queue, setQueue] = useState([]);
  const [log, setLog] = useState([]);
  const [chunkId, setChunkId] = useState(1);
  const [auto, setAuto] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const autoRef = useRef(null);

  const addChunk = () => {
    const baseTime = videoRef.current ? Math.floor(videoRef.current.currentTime) : 0;
    const t = baseTime + Math.floor(Math.random() * 20 + 5);
    const size = `${Math.floor(Math.random() * 500 + 100)}KB`;
    const chunk = { id: chunkId, t, size };
    setQueue(prev => [...prev, chunk]);
    setLog(p => [`+ Chunk #${chunkId} (timestamp ${t}s, ${size}) queued — new node appended at tail. O(1) insert, no shifting.`, ...p.slice(0, 9)]);
    setChunkId(prev => prev + 1);
  };

  const fetchNext = () => {
    setQueue(prev => {
      if (prev.length === 0) {
        setBuffering(true);
        if (videoRef.current) videoRef.current.pause();
        setLog(p => ['⚠️ Queue empty — head is null. Player is BUFFERING, nothing to fetch.', ...p.slice(0, 9)]);
        return prev;
      }
      const fetched = prev[0];
      const rest = prev.slice(1);
      setBuffering(false);
      if (videoRef.current) {
        videoRef.current.currentTime = fetched.t;
        videoRef.current.play();
      }
      setLog(p => [`✅ Chunk #${fetched.id} fetched at ${fetched.t}s — head removed, next node becomes new head. O(1) removal.`, ...p.slice(0, 9)]);
      return rest;
    });
  };

  const clearAll = () => {
    setQueue([]);
    setBuffering(false);
    setLog(p => ['↺ Queue cleared — list reset to empty.', ...p.slice(0, 9)]);
  };

  const toggleAuto = () => {
    if (auto) {
      clearInterval(autoRef.current);
      setAuto(false);
      setLog(p => ['⏹ Auto-fetch stopped.', ...p.slice(0, 9)]);
    } else {
      setAuto(true);
      setLog(p => ['⚡ Auto-fetch started — fetching every 2s.', ...p.slice(0, 9)]);
      autoRef.current = setInterval(fetchNext, 2000);
    }
  };

  useEffect(() => () => clearInterval(autoRef.current), []);

  return (
    <div style={{ minHeight: '100vh', background: `url('/bkgrnd.jpg') center/cover fixed`, fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ minHeight: '100vh', background: 'rgba(5,10,20,0.9)' }}>

        {/* NAV */}
        <div style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,221,0,0.3)', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#fff' }}>Stream<span style={{ color: '#ff4444' }}>DSA</span></div>
          <div style={{ color: '#ffdd00', fontSize: '13px', fontWeight: 'bold' }}>🔗 Singly Linked List Demo</div>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: '1px solid #888', color: '#888', borderRadius: '8px', padding: '6px 16px', cursor: 'pointer', fontSize: '13px' }}>← Back</button>
        </div>

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 32px' }}>

          {/* EXPLANATION */}
          <div style={{ background: 'rgba(255,221,0,0.06)', border: '1px solid rgba(255,221,0,0.3)', borderRadius: '16px', padding: '24px', marginBottom: '32px' }}>
            <div style={{ fontSize: '13px', color: '#ffdd00', letterSpacing: '2px', marginBottom: '8px' }}>REAL PROBLEM SOLVED</div>
            <h2 style={{ color: '#fff', fontSize: '24px', marginBottom: '12px' }}>🔗 Singly Linked List — Network Chunk Fetch Queue</h2>
            <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '14px' }}>
              When streaming a video, the player requests chunks from the server one by one. These requests arrive at unpredictable times.
              A <span style={{ color: '#ffdd00' }}>Singly Linked List</span> holds these pending fetch requests as nodes.
              New chunks append to the <span style={{ color: '#ffdd00' }}>tail in O(1)</span> — no shifting like an array would require.
              The player fetches from the <span style={{ color: '#ffdd00' }}>head in O(1)</span>.
              When the queue empties, the video actually pauses and shows a buffering overlay — exactly what happens on a real stalled stream.
            </p>
          </div>

          {/* VIDEO + LIST SIDE BY SIDE */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>

            {/* VIDEO */}
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,221,0,0.2)', borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ position: 'relative' }}>
                <video
                  ref={videoRef}
                  src="/faasle.mp4"
                  controls
                  style={{ width: '100%', display: 'block', filter: buffering ? 'blur(3px) brightness(0.4)' : 'none', transition: 'filter 0.3s' }}
                />
                {buffering && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                    <div style={{ fontSize: '48px' }}>⏸</div>
                    <div style={{ color: '#ffdd00', fontWeight: 'bold', fontSize: '18px' }}>BUFFERING...</div>
                    <div style={{ color: '#ccc', fontSize: '12px' }}>Queue is empty. Waiting for next chunk.</div>
                  </div>
                )}
              </div>
              <div style={{ padding: '12px 16px' }}>
                <div style={{ color: '#ffdd00', fontSize: '13px', fontWeight: 'bold' }}>
                  {buffering ? '⏸ Stalled — no chunk available' : `▶ Playing`}
                </div>
              </div>
            </div>

            {/* LIST VISUALIZATION */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,221,0,0.2)', borderRadius: '16px', padding: '24px' }}>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>Fetch Queue — {queue.length} pending chunks</div>
              {queue.length === 0 && <div style={{ color: '#444', fontSize: '13px' }}>Queue is empty. Add chunks to begin.</div>}
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                {queue.map((chunk, i) => (
                  <div key={chunk.id} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div style={{
                      padding: '10px 14px', borderRadius: '10px',
                      background: i === 0 ? 'rgba(255,221,0,0.2)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${i === 0 ? '#ffdd00' : 'rgba(255,255,255,0.1)'}`,
                      color: i === 0 ? '#ffdd00' : '#aaa', fontSize: '12px'
                    }}>
                      <div style={{ fontWeight: 'bold' }}>#{chunk.id}</div>
                      <div style={{ fontSize: '11px', color: '#666' }}>{chunk.t}s · {chunk.size}</div>
                      {i === 0 && <div style={{ fontSize: '10px', color: '#ffdd00' }}>HEAD</div>}
                    </div>
                    {i < queue.length - 1 && <div style={{ color: '#ffdd00' }}>→</div>}
                    {i === queue.length - 1 && <div style={{ color: '#555', fontSize: '13px' }}>→ null</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CONTROLS */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            {[
              { label: `+ Queue Chunk #${chunkId}`, action: addChunk, color: '#ffdd00' },
              { label: '✅ Fetch Next', action: fetchNext, color: '#0f0' },
              { label: auto ? '⏹ Stop Auto-Fetch' : '⚡ Auto-Fetch (every 2s)', action: toggleAuto, color: auto ? '#ff4444' : '#44aaff' },
              { label: '↺ Clear', action: clearAll, color: '#555' },
            ].map((b, i) => (
              <button key={i} onClick={b.action} style={{
                background: b.color, color: (b.color === '#ffdd00') ? '#000' : '#fff',
                border: 'none', borderRadius: '8px', padding: '10px 20px',
                cursor: 'pointer', fontSize: '13px', fontWeight: 'bold'
              }}>{b.label}</button>
            ))}
          </div>

          {/* STATS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '24px' }}>
            {[
              { label: 'Queue Size', value: `${queue.length} chunks`, color: '#ffdd00' },
              { label: 'Insert at Tail', value: 'O(1)', color: '#0f0' },
              { label: 'Fetch from Head', value: 'O(1)', color: '#0f0' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,221,0,0.2)', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* LOG */}
          <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,221,0,0.1)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ color: '#888', fontSize: '13px', marginBottom: '10px' }}>📋 Fetch Log</div>
            {log.length === 0 && <div style={{ color: '#444', fontSize: '12px' }}>Queue chunks to begin...</div>}
            {log.map((l, i) => (
              <div key={i} style={{ fontSize: '12px', padding: '4px 0', borderBottom: '1px solid #111', color: i === 0 ? '#ffdd00' : '#555', opacity: 1 - i * 0.08 }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}