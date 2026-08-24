import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCoachAdvice, getRemainingQuota, DAILY_LIMIT } from '../utils/aiClient';

export default function MatchReview() {
  const [result, setResult] = useState('menang');
  const [analyzed, setAnalyzed] = useState(false);
  const [k, setK] = useState(0);
  const [d, setD] = useState(0);
  const [a, setA] = useState(0);
  const [note, setNote] = useState('');
  const [history, setHistory] = useState([]);
  const [evaluation, setEvaluation] = useState('');
  const [quota, setQuota] = useState(DAILY_LIMIT);

  useEffect(() => {
    const saved = localStorage.getItem('immortal_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
    setQuota(getRemainingQuota());
  }, []);

  const handleReview = async () => {
    setAnalyzed(true);
    setEvaluation('Lagi dianalisa sama Coach...');
    
    const prompt = `Match result: ${result}, KDA: ${k}/${d}/${a}. Note: ${note}`;
    const aiResponse = await getCoachAdvice('review', prompt);
    setEvaluation(aiResponse);
    setQuota(getRemainingQuota());

    // Save to history
    const newEntry = {
      id: Date.now(),
      hero: 'Chou', // Hardcoded for now
      result: result === 'menang' ? 'W' : 'L',
      kda: `${k}/${d}/${a}`,
      date: 'Baru saja'
    };
    
    const newHistory = [newEntry, ...history];
    setHistory(newHistory);
    localStorage.setItem('immortal_history', JSON.stringify(newHistory));
  };

  return (
    <div className="review-container">
      <header className="header" style={{ padding: '20px 0', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Match Review</div>
        <div className="header-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ fontSize: '0.75rem', color: quota <= 3 ? '#ff4444' : 'var(--text-muted)', border: '1px solid var(--border-color)', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
            ⚡ {quota}/{DAILY_LIMIT}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '6px', height: '6px', backgroundColor: '#fff' }}></div>
            SYS.ANALYSIS
          </div>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <button 
          onClick={() => setResult('menang')}
          style={{
            flex: 1,
            padding: '12px',
            backgroundColor: result === 'menang' ? '#fff' : 'transparent',
            color: result === 'menang' ? '#000' : 'var(--text-muted)',
            border: result === 'menang' ? '1px solid #fff' : '1px solid var(--border-color)',
            borderRadius: '6px',
            fontWeight: 'bold'
          }}
        >
          Menang
        </button>
        <button 
          onClick={() => setResult('kalah')}
          style={{
            flex: 1,
            padding: '12px',
            backgroundColor: result === 'kalah' ? '#fff' : 'transparent',
            color: result === 'kalah' ? '#000' : 'var(--text-muted)',
            border: result === 'kalah' ? '1px solid #fff' : '1px solid var(--border-color)',
            borderRadius: '6px',
            fontWeight: 'bold'
          }}
        >
          Kalah
        </button>
      </div>

      <section style={{ marginBottom: '24px' }}>
        <div className="section-title">HERO YANG DIPAKAI</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{
            width: '80px', height: '100px',
            border: '1px solid #fff',
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
            padding: '8px', backgroundColor: '#222'
          }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Chou</span>
          </div>
          <div style={{
            width: '80px', height: '100px',
            border: '1px dashed var(--border-color)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            cursor: 'pointer'
          }}>
            <span style={{ color: 'var(--text-muted)' }}>+</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginLeft: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Tap slot kosong untuk ganti
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <div className="section-title">KILL / DEATH / ASSIST</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input type="number" value={k} onChange={(e) => setK(e.target.value)} className="input-field" style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem', paddingRight: '24px' }} />
            <span style={{ position: 'absolute', right: '16px', top: '16px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>K</span>
          </div>
          <div style={{ flex: 1, position: 'relative' }}>
            <input type="number" value={d} onChange={(e) => setD(e.target.value)} className="input-field" style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem', paddingRight: '24px' }} />
            <span style={{ position: 'absolute', right: '16px', top: '16px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>D</span>
          </div>
          <div style={{ flex: 1, position: 'relative' }}>
            <input type="number" value={a} onChange={(e) => setA(e.target.value)} className="input-field" style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem', paddingRight: '24px' }} />
            <span style={{ position: 'absolute', right: '16px', top: '16px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>A</span>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <div className="section-title">CATATAN</div>
        <textarea 
          className="input-field" 
          rows="3" 
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tulis kesulitan di match ini..." 
          style={{ resize: 'none' }}></textarea>
      </section>

      <button className="btn-primary" onClick={handleReview} style={{ marginBottom: '32px' }}>
        Dapetin Review
      </button>

      {analyzed && (
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px', marginBottom: '40px' }}>
          <div className="section-title">COACH IMMORTALEASY BILANG:</div>
          
          <div style={{ marginBottom: '20px' }}>
            <div className="section-title" style={{ fontSize: '0.65rem' }}>EVALUASI</div>
            <p style={{ fontSize: '0.95rem', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
              {evaluation}
            </p>
          </div>
        </div>
      )}

      <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px', paddingBottom: '20px' }}>
        <div className="section-title">RIWAYAT REVIEW</div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {history.length > 0 ? history.map((entry, idx) => (
            <div key={entry.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontWeight: 'bold' }}>{entry.hero}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: entry.result === 'W' ? '#fff' : 'var(--text-muted)' }}>{entry.result}</span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{entry.date}</span>
              </div>
              {idx < history.length - 1 && <div style={{ height: '1px', backgroundColor: 'var(--border-color)', marginTop: '16px' }}></div>}
            </div>
          )) : (
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center' }}>Belum ada match yang direview. Yuk isi yang pertama.</div>
          )}
        </div>
      </section>
    </div>
  );
}
