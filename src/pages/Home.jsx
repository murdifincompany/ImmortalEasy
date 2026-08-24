import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Square, PlayCircle, Maximize } from 'lucide-react';

export default function Home() {
  const [stats, setStats] = useState({ matches: 0, winRate: 0 });

  useEffect(() => {
    const saved = localStorage.getItem('immortal_history');
    if (saved) {
      const history = JSON.parse(saved);
      const totalMatches = history.length;
      const wins = history.filter(h => h.result === 'W').length;
      const winRate = totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0;
      setStats({ matches: totalMatches, winRate });
    }
  }, []);

  return (
    <div className="home-container">
      <header className="header" style={{ padding: '20px 0', borderBottom: 'none', marginBottom: '20px' }}>
        <div className="header-title" style={{ fontSize: '1.4rem' }}>Immortal<span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>Easy</span></div>
        <div className="header-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '6px', height: '6px', backgroundColor: '#fff' }}></div>
          SYS.ONLINE
        </div>
      </header>

      <section style={{ marginBottom: '32px' }}>
        <h1 className="h1">Siap grind hari ini?</h1>
        <p className="p-muted" style={{ fontSize: '1rem', lineHeight: '1.4' }}>
          Coach lu di kantong. Main pinter, menang lebih sering.
        </p>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
        <Link to="/draft-coach" className="card" style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ border: '1px solid var(--border-color)', padding: '8px', borderRadius: '4px' }}>
              <Square size={20} />
            </div>
            <div className="section-title" style={{ margin: 0 }}>LIVE PICK</div>
          </div>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Draft Coach</h2>
          <p className="p-muted">Pilih hero terbaik buat tim lu.</p>
        </Link>

        <Link to="/live-coach" className="card" style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ border: '1px solid var(--border-color)', padding: '8px', borderRadius: '4px' }}>
              <PlayCircle size={20} />
            </div>
            <div className="section-title" style={{ margin: 0 }}>READY</div>
          </div>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Live Coach</h2>
          <p className="p-muted">Tips real-time pas lagi main.</p>
        </Link>

        <Link to="/match-review" className="card" style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ border: '1px solid var(--border-color)', padding: '8px', borderRadius: '4px' }}>
              <Maximize size={20} />
            </div>
          </div>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Match Review</h2>
          <p className="p-muted">Analisis match, belajar dari replay.</p>
        </Link>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <div className="section-title">TIPS HARI INI</div>
        <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
          Jangan lupa cek map tiap 5 detik. Awareness = win.
        </p>
      </section>

      <div style={{ 
        border: '1px solid var(--border-color)', 
        padding: '16px', 
        borderRadius: '4px',
        display: 'flex',
        justifyContent: 'center',
        fontFamily: 'monospace',
        fontSize: '0.8rem',
        letterSpacing: '0.05em',
        color: 'var(--text-muted)'
      }}>
        SESSION: <span style={{ color: '#fff', fontWeight: 'bold', margin: '0 8px' }}>{stats.matches} Match Direview</span> · WIN RATE: <span style={{ color: '#fff', fontWeight: 'bold', marginLeft: '8px' }}>{stats.winRate}%</span>
      </div>
    </div>
  );
}
