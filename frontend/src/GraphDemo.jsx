import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const QUALITIES = {
  '1080p': { neighbors: ['720p'], speed: 8, color: '#cc44ff' },
  '720p':  { neighbors: ['1080p', '480p'], speed: 5, color: '#44aaff' },
  '480p':  { neighbors: ['720p', '240p'], speed: 3, color: '#00ff88' },
  '240p':  { neighbors: ['480p'], speed: 1, color: '#ffdd00' },
};
const FILTERS = { '1080p': 'none', '720p': 'none', '480p': 'blur(1px)', '240p': 'blur(3px) brightness(0.7)' };

export default function GraphDemo() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [bandwidth, setBandwidth] = useState(5);
  const [current, setCurrent] = useState('1080p');
  const [bfsPath, setBfsPath] = useState([]);
  const [log, setLog] = useState([]);

  const runBFS = () => {
    const needed = bandwidth >= 7 ? '1080p' : bandwidth >= 4 ? '720p' : bandwidth >= 2 ? '480p' : '240p';
    const visited = new Set();
    const queue = [[current]];
    let path = [];
    while (queue.length > 0) {
      const p = queue.shift();
      const node = p[p.length - 1];
      if (visited.has(node)) continue;
      visited.add(node);
      if (node === needed) { path = p; break; }
      for (const n of QUALITIES[node].neighbors) if (!visited.has(n)) queue.push([...p, n]);
    }
    setBfsPath(path);
    setCurrent(needed);
    setLog(p => [`📡 ${bandwidth}Mbps → ${needed} | Path: ${path.join(' → ')} | ${path.length - 1} hops`, ...p.slice(0, 9)]);
  };

  return (
    <div style={{ minHeight: '100vh', background: `url('/bkgrnd.jpg') center/cover fixed`, fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ minHeight: '100vh', background: 'rgba(5,10,20,0.9)' }}>
        <div style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(204,68,255,0.3)', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#fff' }}>Stream<span style={{ color: '#ff4444' }}>DSA</span></div>
          <div style={{ color: '#cc44ff', fontSize: '13px', fontWeight: 'bold' }}>🕸️ Graph BFS Demo</div>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: '1px solid #888', color: '#888', borderRadius: '8px', padding: '6px 16px', cursor: 'pointer', fontSize: '13px' }}>← Back</button>
        </div>

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 32px' }}>
          <div style={{ background: 'rgba(204,68,255,0.06)', border: '1px solid rgba(204,68,255,0.3)', borderRadius: '16px', padding: '24px', marginBottom: '32px' }}>
            <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '14px' }}>
              Slow networks freeze HD video instead of adapting. Quality levels form a <span style={{ color: '#cc44ff' }}>Graph</span> — <span style={{ color: '#cc44ff' }}>BFS</span> finds the shortest path to the best quality for current bandwidth. O(V+E).
            </p>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(204,68,255,0.2)', borderRadius: '16px', overflow: 'hidden', marginBottom: '24px', maxWidth: '700px' }}>
            <video ref={videoRef} src="/faasle.mp4" autoPlay loop controls style={{ width: '100%', display: 'block', filter: FILTERS[current], transition: 'filter 0.4s' }} />
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(204,68,255,0.2)', borderRadius: '16px', padding: '32px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {Object.entries(QUALITIES).map(([q, d]) => (
                <div key={q} style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ width: '70px', height: '70px', borderRadius: '50%', margin: '0 auto',
                    background: current === q ? d.color : 'rgba(255,255,255,0.05)',
                    border: `2px solid ${bfsPath.includes(q) ? d.color : 'rgba(255,255,255,0.1)'}`,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    color: current === q ? '#000' : d.color, fontWeight: 'bold', fontSize: '12px' }}>
                    <div>{q}</div><div style={{ fontSize: '9px' }}>{d.speed}Mbps</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(204,68,255,0.2)', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
              <input type="range" min="1" max="10" value={bandwidth} onChange={e => setBandwidth(Number(e.target.value))} style={{ flex: 1 }} />
              <div style={{ color: '#cc44ff', fontWeight: 'bold' }}>{bandwidth}Mbps</div>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {[1,3,5,9].map(v => (
                <button key={v} onClick={() => setBandwidth(v)} style={{ background: bandwidth === v ? '#cc44ff' : '#333', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 14px', cursor: 'pointer', fontSize: '12px' }}>{v}Mbps</button>
              ))}
            </div>
            <button onClick={runBFS} style={{ width: '100%', background: '#cc44ff', color: '#fff', border: 'none', borderRadius: '8px', padding: '12px', cursor: 'pointer', fontWeight: 'bold' }}>🔍 Run BFS</button>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ color: '#888', fontSize: '13px', marginBottom: '10px' }}>📋 Log</div>
            {log.map((l, i) => <div key={i} style={{ fontSize: '12px', padding: '4px 0', borderBottom: '1px solid #111', color: i === 0 ? '#cc44ff' : '#555' }}>{l}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}