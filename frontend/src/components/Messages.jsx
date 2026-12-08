import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaTrash, FaEnvelope } from 'react-icons/fa';
import './Dashboard/dashboard.css';

import { API_URL, apiFetch } from '../api';

const Messages = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!API_URL) return;
    apiFetch(`${API_URL}/contact`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.data)) setMessages(d.data);
      })
      .catch(() => {});
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      const res = await apiFetch(`${API_URL}/contact/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => prev.filter((m) => m._id !== id));
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <button className="back-btn" onClick={() => navigate('/admin')}>
          <FaArrowLeft /> Back to Dashboard
        </button>
        <h1>
          Inbox <span>Messages</span>
        </h1>
        <p>Messages submitted from your portfolio contact form</p>
      </div>

      <div className="dashboard-list-container">
        {messages.length === 0 ? (
          <div className="dashboard-list-empty">No messages received yet.</div>
        ) : (
          messages.map((msg) => (
            <div key={msg._id} className="dashboard-list-item">
              <div className="dashboard-list-item-header">
                <div className="dashboard-list-item-content col">
                  <h3 className="dashboard-list-item-title">{msg.name}</h3>
                  <p className="dashboard-list-item-subtitle">
                    <FaEnvelope style={{ marginRight: 6 }} />
                    {msg.email} · {new Date(msg.createdAt).toLocaleString()}
                  </p>
                  <p className="dashboard-list-item-desc" style={{ marginTop: 8 }}>
                    {msg.message}
                  </p>
                </div>

                <div className="dashboard-list-item-actions">
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="dashboard-action-btn delete"
                    aria-label="Delete message"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Messages;
