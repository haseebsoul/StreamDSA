import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (username === 'haseeb' && password === '1234') {
      setError('');
      localStorage.setItem('loggedIn', 'true');
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try haseeb / 1234');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `url('/deadpool.jpg') center center / cover no-repeat fixed`,
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.75)' }} />

      <div className="glass fadeIn" style={{
        position: 'relative', zIndex: 1,
        padding: '48px', width: '400px', textAlign: 'center'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '8px' }}>🔐</div>
        <h2 style={{ color: '#fff', marginBottom: '4px', fontSize: '26px' }}>Welcome Back</h2>
        <p style={{ color: '#888', fontSize: '13px', marginBottom: '32px' }}>
          Login to access StreamDSA Lab
        </p>

        <input
          className="input-field"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Username"
        />
        <input
          className="input-field"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />

        {error && (
          <div style={{ color: '#ff4444', fontSize: '13px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <button onClick={handleLogin} className="btn-red" style={{
          width: '100%', borderRadius: '10px',
          padding: '14px', fontSize: '16px'
        }}>
          Login
        </button>

        <p style={{ color: '#555', fontSize: '12px', marginTop: '20px' }}>
          Credentials: haseeb / 1234
        </p>
      </div>
    </div>
  );
}