import { useState, useEffect } from 'react';
import { User, Trash2, Award, Activity, Star } from 'lucide-react';

export default function Profile() {
  const [stats, setStats] = useState({ matches: 0, winRate: 0, favHero: '-' });
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const saved = localStorage.getItem('immortal_history');
    if (saved) {
      const parsedHistory = JSON.parse(saved);
      setHistory(parsedHistory);
      
      const totalMatches = parsedHistory.length;
      const wins = parsedHistory.filter(h => h.result === 'W').length;
      const winRate = totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0;
      
      // Calculate favorite hero
      const heroCounts = {};
      let maxCount = 0;
      let favHero = '-';
      
      parsedHistory.forEach(h => {
        heroCounts[h.hero] = (heroCounts[h.hero] || 0) + 1;
        if (heroCounts[h.hero] > maxCount) {
          maxCount = heroCounts[h.hero];
          favHero = h.hero;
        }
      });

      setStats({ matches: totalMatches, winRate, favHero });
    } else {
      setHistory([]);
      setStats({ matches: 0, winRate: 0, favHero: '-' });
    }
  };

  const handleReset = () => {
    if (window.confirm('Yakin mau hapus semua data history lu? Data yang ilang gabisa balik lagi bro.')) {
      localStorage.removeItem('immortal_history');
      loadData();
    }
  };

  return (
    <div className="profile-container">
      <header className="header" style={{ padding: '20px 0', marginBottom: '20px' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Profile</div>
        <div className="header-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '6px', height: '6px', backgroundColor: '#fff' }}></div>
          SYS.USER
        </div>
      </header>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <div style={{ 
          width: '64px', height: '64px', 
          backgroundColor: '#333', 
          borderRadius: '50%', 
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          border: '2px solid var(--border-color)'
        }}>
          <User size={32} color="#fff" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Player 1</h2>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Gen-Z Tryharder</div>
        </div>
      </div>

      <section style={{ marginBottom: '32px' }}>
        <div className="section-title">STATISTIK PERSONAL</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
              <Activity size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>MATCHES</span>
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{stats.matches}</div>
          </div>
          <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
              <Award size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>WIN RATE</span>
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{stats.winRate}%</div>
          </div>
          <div className="card" style={{ gridColumn: 'span 2', marginBottom: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
              <Star size={16} />
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>HERO FAVORIT</span>
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{stats.favHero}</div>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <div className="section-title">PENGATURAN DATA</div>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Hapus Riwayat</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mereset semua data Match Review dari memori lokal.</div>
          </div>
          <button 
            onClick={handleReset}
            style={{ 
              padding: '8px', 
              backgroundColor: 'rgba(255, 50, 50, 0.1)', 
              color: '#ff4444',
              borderRadius: '4px',
              border: '1px solid rgba(255, 50, 50, 0.3)'
            }}
          >
            <Trash2 size={20} />
          </button>
        </div>
      </section>
      
      <div style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
        v1.0.0-draft · Local Storage Active
      </div>
    </div>
  );
}
