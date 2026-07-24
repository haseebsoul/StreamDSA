import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DSA_CARDS = [
  {
    id: 'circular-queue',
    icon: '🔄',
    title: 'Circular Queue',
    concept: 'Array-based circular buffer',
    problem: 'Video stops when buffer runs out of memory slots',
    solution: 'Pointer wraps around using (rear+1)%N — zero memory waste',
    complexity: 'O(1)',
    color: '#ff4444',
    glow: 'rgba(255,68,68,0.4)',
  },
  {
    id: 'circular-list',
    icon: '♾️',
    title: 'Circular Linked List',
    concept: 'Nodes linked in a ring structure',
    problem: 'Playlist ends and music stops playing',
    solution: 'Last node points back to head — infinite seamless loop',
    complexity: 'O(1)',
    color: '#ff8800',
    glow: 'rgba(255,136,0,0.4)',
  },
  {
    id: 'linked-list',
    icon: '🔗',
    title: 'Singly Linked List',
    concept: 'Dynamic chain of fetch requests',
    problem: 'Network chunks arrive unpredictably and must queue up',
    solution: 'Each chunk request is a node — append O(1), no shifting',
    complexity: 'O(1) insert',
    color: '#ffdd00',
    glow: 'rgba(255,221,0,0.4)',
  },
  {
    id: 'stack',
    icon: '📚',
    title: 'Stack',
    concept: 'LIFO seek history tracker',
    problem: 'User seeks forward and cannot go back to previous position',
    solution: 'Every seek pushes position — Back button pops the stack',
    complexity: 'O(1)',
    color: '#00ff88',
    glow: 'rgba(0,255,136,0.4)',
  },
  {
    id: 'bst',
    icon: '🌳',
    title: 'Binary Search Tree',
    concept: 'Timestamp-indexed frame catalog',
    problem: 'Seeking to second 94 requires scanning all frames linearly',
    solution: 'BST keyed by timestamp finds exact frame in O(log N)',
    complexity: 'O(log N)',
    color: '#44aaff',
    glow: 'rgba(68,170,255,0.4)',
  },
  {
    id: 'graph',
    icon: '🕸️',
    title: 'Graph — BFS',
    concept: 'Quality level network traversal',
    problem: 'Slow network causes HD video to freeze instead of adapting',
    solution: 'BFS finds optimal quality path: 1080p→720p→480p→240p',
    complexity: 'O(V+E)',
    color: '#cc44ff',
    glow: 'rgba(204,68,255,0.4)',
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      minHeight: '100vh',
      background: `url('/bkgrnd.jpg') center/cover fixed`,
      fontFamily: 'Segoe UI, sans-serif'
    }}>
      <div style={{ minHeight: '100vh', background: 'rgba(5,10,20,0.9)' }}>

        {/* NAV */}
        <div style={{
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255,68,68,0.2)',
          padding: '14px 32px', display: 'flex',
          alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 100
        }}>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#fff' }}>
            Stream<span style={{ color: '#ff4444' }}>DSA</span>
          </div>
          <div style={{ color: '#888', fontSize: '13px' }}>
            Select a Data Structure to explore its real streaming solution
          </div>
          <button onClick={() => {
            localStorage.removeItem('loggedIn');
            navigate('/');
          }} style={{
            background: 'transparent', border: '1px solid #ff4444',
            color: '#ff4444', borderRadius: '8px',
            padding: '6px 16px', cursor: 'pointer', fontSize: '13px'
          }}>Logout</button>
        </div>

        {/* HEADER */}
        <div style={{ textAlign: 'center', padding: '48px 32px 32px' }}>
          <div style={{ fontSize: '13px', color: '#ff4444', letterSpacing: '3px', marginBottom: '12px' }}>
            DSA PROJECT — SEMESTER V
          </div>
          <h1 style={{ fontSize: '42px', fontWeight: '900', color: '#fff', marginBottom: '12px' }}>
            Choose Your <span style={{ color: '#ff4444' }}>Data Structure</span>
          </h1>
          <p style={{ color: '#888', fontSize: '15px', maxWidth: '600px', margin: '0 auto' }}>
            Each concept below solves a real video streaming problem. Click any card to see a live demonstration with full explanation.
          </p>
        </div>

        {/* 6 CARDS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
          padding: '0 48px 48px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {DSA_CARDS.map((card) => (
            <div
              key={card.id}
              onMouseEnter={() => setHovered(card.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => navigate(`/demo/${card.id}`)}
              style={{
                background: hovered === card.id ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${hovered === card.id ? card.color : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '20px', padding: '32px 28px',
                cursor: 'pointer', transition: 'all 0.3s ease',
                boxShadow: hovered === card.id ? `0 0 40px ${card.glow}` : 'none',
                transform: hovered === card.id ? 'translateY(-6px)' : 'translateY(0)',
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>{card.icon}</div>
              <div style={{
                display: 'inline-block',
                background: `${card.color}22`,
                border: `1px solid ${card.color}`,
                borderRadius: '20px', padding: '4px 12px',
                fontSize: '11px', color: card.color,
                fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px'
              }}>{card.concept}</div>
              <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>{card.title}</h3>
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>❌ THE PROBLEM</div>
                <div style={{ fontSize: '13px', color: '#aaa', lineHeight: 1.5 }}>{card.problem}</div>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>✅ THE SOLUTION</div>
                <div style={{ fontSize: '13px', color: '#ccc', lineHeight: 1.5 }}>{card.solution}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{
                  background: `${card.color}33`, borderRadius: '8px',
                  padding: '6px 12px', fontSize: '14px',
                  fontWeight: 'bold', color: card.color
                }}>{card.complexity}</div>
                <div style={{
                  color: hovered === card.id ? card.color : '#555',
                  fontSize: '13px', fontWeight: 'bold', transition: 'color 0.3s'
                }}>See Demo →</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}