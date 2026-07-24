import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

class BSTNode {
  constructor(timestamp, frameId) {
    this.timestamp = timestamp;
    this.frameId = frameId;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() { this.root = null; }
  insert(timestamp, frameId) {
    const node = new BSTNode(timestamp, frameId);
    if (!this.root) { this.root = node; return; }
    let curr = this.root;
    while (true) {
      if (timestamp < curr.timestamp) {
        if (!curr.left) { curr.left = node; return; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = node; return; }
        curr = curr.right;
      }
    }
  }
  search(timestamp) {
    let curr = this.root;
    let steps = [];
    while (curr) {
      steps.push({ ts: curr.timestamp, fid: curr.frameId });
      if (timestamp === curr.timestamp) return { found: curr, steps };
      curr = timestamp < curr.timestamp ? curr.left : curr.right;
    }
    return { found: null, steps };
  }
}

const INITIAL_FRAMES = [
  { ts: 50, fid: 'F001' }, { ts: 25, fid: 'F002' }, { ts: 75, fid: 'F003' },
  { ts: 10, fid: 'F004' }, { ts: 40, fid: 'F005' }, { ts: 60, fid: 'F006' },
  { ts: 90, fid: 'F007' },
];

export default function BSTDemo() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [bst] = useState(() => {
    const b = new BST();
    INITIAL_FRAMES.forEach(f => b.insert(f.ts, f.fid));
    return b;
  });
  const [searchTs, setSearchTs] = useState(60);
  const [result, setResult] = useState(null);
  const [log, setLog] = useState([]);

  const doSearch = () => {
    const { found, steps } = bst.search(searchTs);
    setResult({ found, steps });
    const stepStr = steps.map(s => `${s.ts}s`).join(' → ');

    if (videoRef.current) {
      videoRef.current.currentTime = searchTs;
      videoRef.current.play();
    }

    if (found) {
      setLog(p => [`✅ Found ${found.frameId} at ${found.timestamp}s in ${steps.length} steps: ${stepStr} — video jumped to ${searchTs}s`, ...p.slice(0, 9)]);
    } else {
      setLog(p => [`❌ Timestamp ${searchTs}s not found. Checked: ${stepStr} — video still jumped to ${searchTs}s (nearest scan)`, ...p.slice(0, 9)]);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: `url('/bkgrnd.jpg') center/cover fixed`, fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ minHeight: '100vh', background: 'rgba(5,10,20,0.9)' }}>

        <div style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(68,170,255,0.3)', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#fff' }}>Stream<span style={{ color: '#ff4444' }}>DSA</span></div>
          <div style={{ color: '#44aaff', fontSize: '13px', fontWeight: 'bold' }}>🌳 Binary Search Tree Demo</div>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: '1px solid #888', color: '#888', borderRadius: '8px', padding: '6px 16px', cursor: 'pointer', fontSize: '13px' }}>← Back</button>
        </div>

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 32px' }}>

          <div style={{ background: 'rgba(68,170,255,0.06)', border: '1px solid rgba(68,170,255,0.3)', borderRadius: '16px', padding: '24px', marginBottom: '32px' }}>
            <div style={{ fontSize: '13px', color: '#44aaff', letterSpacing: '2px', marginBottom: '8px' }}>REAL PROBLEM SOLVED</div>
            <h2 style={{ color: '#fff', fontSize: '24px', marginBottom: '12px' }}>🌳 BST — Frame Timestamp Lookup</h2>
            <p style={{ color: '#aaa', lineHeight: 1.7, fontSize: '14px' }}>
              Clicking a specific second on the timeline means the player must find the exact frame for that timestamp.
              A linear scan checks every frame — <span style={{ color: '#ff4444' }}>O(N)</span>.
              A <span style={{ color: '#44aaff' }}>Binary Search Tree keyed by timestamp</span> eliminates half the remaining frames at every step.
              Left subtree holds earlier timestamps, right holds later. Search is <span style={{ color: '#44aaff' }}>O(log N)</span>.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>

            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(68,170,255,0.2)', borderRadius: '16px', overflow: 'hidden' }}>
              <video ref={videoRef} src="/faasle.mp4" controls style={{ width: '100%', display: 'block' }} />
              <div style={{ padding: '12px 16px' }}>
                <div style={{ color: '#44aaff', fontSize: '13px', fontWeight: 'bold' }}>Jumps to searched timestamp on Search</div>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(68,170,255,0.2)', borderRadius: '16px', padding: '24px' }}>
              <div style={{ fontSize: '13px', color: '#888', marginBottom: '20px' }}>BST Structure — keyed by timestamp (seconds)</div>
              <div style={{ fontFamily: 'monospace', fontSize: '13px', color: '#aaa', lineHeight: 2, textAlign: 'center' }}>
                <div>50s (F001)</div>
                <div>├── 25s (F002) &nbsp;&nbsp;&nbsp;&nbsp;└── 75s (F003)</div>
                <div>├─10s(F004) ├─40s(F005) &nbsp;&nbsp;├─60s(F006) └─90s(F007)</div>
              </div>
              {result && (
                <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(68,170,255,0.1)', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ color: '#44aaff', fontSize: '13px' }}>
                    Search path: {result.steps.map(s => `${s.ts}s`).join(' → ')}
                    {result.found ? ` ✅ Found: ${result.found.frameId}` : ' ❌ Not found'}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(68,170,255,0.2)', borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
            <div style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>Search by timestamp</div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                type="range" min="10" max="90" step="5"
                value={searchTs}
                onChange={e => setSearchTs(Number(e.target.value))}
                style={{ flex: 1 }}
              />
              <div style={{ color: '#44aaff', fontWeight: 'bold', minWidth: '60px' }}>{searchTs}s</div>
              <button onClick={doSearch} style={{ background: '#44aaff', color: '#000', border: 'none', borderRadius: '8px', padding: '10px 20px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                Search →
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '24px' }}>
            {[
              { label: 'Frames in BST', value: '7', color: '#44aaff' },
              { label: 'BST Search', value: 'O(log N)', color: '#0f0' },
              { label: 'Linear Search', value: 'O(N)', color: '#f44' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(68,170,255,0.2)', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 'bold', color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(68,170,255,0.1)', borderRadius: '12px', padding: '16px' }}>
            <div style={{ color: '#888', fontSize: '13px', marginBottom: '10px' }}>📋 Search Log</div>
            {log.length === 0 && <div style={{ color: '#444', fontSize: '12px' }}>Use slider and press Search...</div>}
            {log.map((l, i) => (
              <div key={i} style={{ fontSize: '12px', padding: '4px 0', borderBottom: '1px solid #111', color: i === 0 ? '#44aaff' : '#555', opacity: 1 - i * 0.08 }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}