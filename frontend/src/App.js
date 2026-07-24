import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './pages/index.css';
import Landing from './pages/landing';
import Login from './pages/login_page';
import Dashboard from './pages/dashboard';
import CircularQueueDemo from './CircularQueueDemo';
import CircularListDemo from './CircularListDemo';
import LinkedListDemo from './LinkedListDemo';
import StackDemo from './StackDemo';
import BSTDemo from './BSTDemo';
import GraphDemo from './GraphDemo';

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
  return isLoggedIn ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/demo/circular-queue" element={<ProtectedRoute><CircularQueueDemo /></ProtectedRoute>} />
        <Route path="/demo/circular-list" element={<ProtectedRoute><CircularListDemo /></ProtectedRoute>} />
        <Route path="/demo/linked-list" element={<ProtectedRoute><LinkedListDemo /></ProtectedRoute>} />
        <Route path="/demo/stack" element={<ProtectedRoute><StackDemo /></ProtectedRoute>} />
        <Route path="/demo/bst" element={<ProtectedRoute><BSTDemo /></ProtectedRoute>} />
        <Route path="/demo/graph" element={<ProtectedRoute><GraphDemo /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}