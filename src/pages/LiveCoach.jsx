import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { getCoachAdvice, getRemainingQuota, DAILY_LIMIT } from '../utils/aiClient';

export default function LiveCoach() {
  const [situation, setSituation] = useState('');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [quota, setQuota] = useState(DAILY_LIMIT);

  // Initialize quota
  useState(() => {
    setQuota(getRemainingQuota());
  }, []);

  const quickSituations = [
    "Kalah gold di early",
    "Lagi kontes Lord",
    "Musuh bawa Fanny",
    "Kena split push terus"
  ];

  const handleSend = async (text) => {
    const userMsg = text || situation;
    if (!userMsg.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setSituation('');
    setIsTyping(true);

    const aiResponse = await getCoachAdvice('live', userMsg);
    
    setMessages(prev => [...prev, { sender: 'coach', text: aiResponse }]);
    setIsTyping(false);
    setQuota(getRemainingQuota());
  };

  return (
    <div className="live-container" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - var(--nav-height) - 40px)' }}>
      <header className="header" style={{ padding: '20px 0', marginBottom: '10px', flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontWeight: 'bold' }}>
          <ChevronLeft size={24} />
          Live Coach
        </Link>
        <div className="header-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ fontSize: '0.75rem', color: quota <= 3 ? '#ff4444' : 'var(--text-muted)', border: '1px solid var(--border-color)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
            ⚡ {quota}/{DAILY_LIMIT}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '6px', height: '6px', backgroundColor: '#fff' }}></div>
            SYS.LIVE
          </div>
        </div>
      </header>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {messages.length === 0 ? (
          <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div style={{ marginBottom: '16px', fontSize: '0.9rem' }}>Pilih situasi cepat di bawah atau ketik langsung.</div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} style={{ 
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '85%'
            }}>
              <div style={{ 
                fontSize: '0.65rem', 
                color: 'var(--text-muted)', 
                marginBottom: '4px',
                textAlign: msg.sender === 'user' ? 'right' : 'left'
              }}>
                {msg.sender === 'user' ? 'LU' : 'COACH IMMORTALEASY'}
              </div>
              <div style={{
                backgroundColor: msg.sender === 'user' ? '#fff' : 'var(--bg-card)',
                color: msg.sender === 'user' ? '#000' : '#fff',
                padding: '12px 16px',
                borderRadius: '8px',
                border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                fontSize: '0.95rem',
                lineHeight: '1.4'
              }}>
                {msg.text}
              </div>
            </div>
          ))
        )}
        
        {isTyping && (
          <div style={{ alignSelf: 'flex-start', color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'monospace' }}>
            Coach lagi mikir...
          </div>
        )}
      </div>

      <div style={{ flexShrink: 0, borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: 'auto' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginBottom: '16px', paddingBottom: '4px' }}>
          {quickSituations.map((sit, idx) => (
            <button 
              key={idx}
              onClick={() => handleSend(sit)}
              style={{
                padding: '6px 12px',
                borderRadius: '20px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'transparent',
                color: 'var(--text-main)',
                fontSize: '0.75rem',
                whiteSpace: 'nowrap'
              }}
            >
              {sit}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="text" 
            className="input-field" 
            placeholder="Ada apa di in-game bro?" 
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            style={{ flex: 1 }}
          />
          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '0 20px' }}
            onClick={() => handleSend()}
            disabled={!situation.trim()}
          >
            Kirim
          </button>
        </div>
      </div>
    </div>
  );
}
