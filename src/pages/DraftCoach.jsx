import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';
import heroesData from '../data/heroes.json';
import { getCoachAdvice, getRemainingQuota, DAILY_LIMIT } from '../utils/aiClient';

export default function DraftCoach() {
  const [allyTeam, setAllyTeam] = useState([null, null, null, null, null]);
  const [enemyTeam, setEnemyTeam] = useState([null, null, null, null, null]);
  
  // 'ally' or 'enemy' and the index 0-4
  const [activeSlot, setActiveSlot] = useState({ team: 'ally', index: 0 });
  const [activeFilter, setActiveFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [analyzed, setAnalyzed] = useState(false);
  const [evaluation, setEvaluation] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [quota, setQuota] = useState(DAILY_LIMIT);

  useMemo(() => {
    setQuota(getRemainingQuota());
  }, []);

  const roles = ['Tank', 'Fighter', 'Assassin', 'Mage', 'Marksman', 'Support'];

  const getHeroName = (id) => {
    if (!id) return '';
    const hero = heroesData.find(h => h.id === id);
    return hero ? hero.name : '';
  };

  const handleHeroSelect = (heroId) => {
    if (activeSlot.team === 'ally') {
      const newTeam = [...allyTeam];
      newTeam[activeSlot.index] = heroId;
      setAllyTeam(newTeam);
      
      // Auto advance to next empty slot if any
      const nextEmpty = newTeam.findIndex((h, i) => h === null && i > activeSlot.index);
      if (nextEmpty !== -1) setActiveSlot({ team: 'ally', index: nextEmpty });
    } else {
      const newTeam = [...enemyTeam];
      newTeam[activeSlot.index] = heroId;
      setEnemyTeam(newTeam);
      
      // Auto advance
      const nextEmpty = newTeam.findIndex((h, i) => h === null && i > activeSlot.index);
      if (nextEmpty !== -1) setActiveSlot({ team: 'enemy', index: nextEmpty });
    }
  };

  const filteredHeroes = useMemo(() => {
    return heroesData.filter(hero => {
      const matchRole = activeFilter ? hero.role === activeFilter : true;
      const matchSearch = hero.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchRole && matchSearch;
    });
  }, [activeFilter, searchQuery]);

  const hasSelectedAny = allyTeam.some(h => h !== null) || enemyTeam.some(h => h !== null);

  const handleAnalyze = async () => {
    setAnalyzed(true);
    setIsAnalyzing(true);
    setEvaluation('Coach lagi merhatiin draft...');

    const allyNames = allyTeam.map(id => getHeroName(id) || 'Kosong').join(', ');
    const enemyNames = enemyTeam.map(id => getHeroName(id) || 'Kosong').join(', ');
    
    const prompt = `Tim gw: ${allyNames}. Tim musuh: ${enemyNames}. Tolong analisa kelemahan & kelebihan draft ini, dan saran pick/ban.`;
    
    const aiResponse = await getCoachAdvice('draft', prompt);
    setEvaluation(aiResponse);
    setIsAnalyzing(false);
    setQuota(getRemainingQuota());
  };

  return (
    <div className="draft-container">
      <header className="header" style={{ padding: '20px 0', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontWeight: 'bold' }}>
          <ChevronLeft size={24} />
          Draft Coach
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

      <section style={{ marginBottom: '24px' }}>
        <div className="section-title">TIM KAMU (ALLY)</div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {allyTeam.map((heroId, idx) => (
            <button key={`ally-${idx}`} 
              onClick={() => setActiveSlot({ team: 'ally', index: idx })}
              style={{
                width: '60px', height: '80px', 
                border: activeSlot.team === 'ally' && activeSlot.index === idx 
                        ? '2px solid #fff' 
                        : (heroId ? '1px solid var(--border-color)' : '1px dashed var(--border-color)'),
                display: 'flex', flexDirection: 'column', justifyContent: heroId ? 'flex-end' : 'center', alignItems: 'center',
                backgroundColor: heroId ? '#222' : 'transparent',
                padding: '6px',
                position: 'relative'
              }}>
              {heroId ? (
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{getHeroName(heroId)}</span>
              ) : (
                <span style={{ color: 'var(--text-muted)' }}>+</span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '32px' }}>
        <div className="section-title">TIM MUSUH (ENEMY)</div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {enemyTeam.map((heroId, idx) => (
            <button key={`enemy-${idx}`} 
              onClick={() => setActiveSlot({ team: 'enemy', index: idx })}
              style={{
                width: '60px', height: '80px', 
                border: activeSlot.team === 'enemy' && activeSlot.index === idx 
                        ? '2px solid #fff' 
                        : (heroId ? '1px solid var(--border-color)' : '1px dashed var(--border-color)'),
                display: 'flex', flexDirection: 'column', justifyContent: heroId ? 'flex-end' : 'center', alignItems: 'center',
                backgroundColor: heroId ? '#222' : 'transparent',
                padding: '6px',
                position: 'relative'
              }}>
              {heroId ? (
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{getHeroName(heroId)}</span>
              ) : (
                <span style={{ color: 'var(--text-muted)' }}>+</span>
              )}
            </button>
          ))}
        </div>
      </section>

      <div style={{ position: 'relative', marginBottom: '16px' }}>
        <Search size={18} style={{ position: 'absolute', left: '12px', top: '13px', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          className="input-field" 
          placeholder="Cari hero..." 
          style={{ paddingLeft: '40px' }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginBottom: '20px', paddingBottom: '4px' }}>
        <button 
          onClick={() => setActiveFilter('')}
          style={{
            padding: '6px 16px',
            borderRadius: '20px',
            border: '1px solid var(--border-color)',
            backgroundColor: activeFilter === '' ? '#fff' : 'transparent',
            color: activeFilter === '' ? '#000' : 'var(--text-main)',
            fontSize: '0.8rem',
            whiteSpace: 'nowrap'
          }}
        >
          All
        </button>
        {roles.map(role => (
          <button 
            key={role}
            onClick={() => setActiveFilter(role)}
            style={{
              padding: '6px 16px',
              borderRadius: '20px',
              border: '1px solid var(--border-color)',
              backgroundColor: activeFilter === role ? '#fff' : 'transparent',
              color: activeFilter === role ? '#000' : 'var(--text-main)',
              fontSize: '0.8rem',
              whiteSpace: 'nowrap'
            }}
          >
            {role}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '32px' }}>
        {filteredHeroes.map(hero => {
          const isSelected = allyTeam.includes(hero.id) || enemyTeam.includes(hero.id);
          return (
            <button 
              key={hero.id} 
              onClick={() => handleHeroSelect(hero.id)}
              disabled={isSelected}
              style={{
                border: '1px solid var(--border-color)',
                padding: '12px 8px',
                borderRadius: '4px',
                backgroundColor: isSelected ? 'transparent' : 'var(--bg-card)',
                color: isSelected ? 'var(--text-muted)' : 'var(--text-main)',
                fontSize: '0.85rem',
                opacity: isSelected ? 0.5 : 1
              }}>
              {hero.name}
            </button>
          )
        })}
      </div>

      <button className="btn-primary" onClick={handleAnalyze} disabled={!hasSelectedAny || isAnalyzing} style={{ marginBottom: '24px', opacity: (!hasSelectedAny || isAnalyzing) ? 0.5 : 1 }}>
        Analisa Draft
      </button>

      {analyzed ? (
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
          <div className="section-title">COACH IMMORTALEASY BILANG:</div>
          
          <div style={{ marginBottom: '20px' }}>
            <div className="section-title" style={{ fontSize: '0.65rem' }}>EVALUASI DRAFT</div>
            <p style={{ fontSize: '0.95rem', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
              {evaluation}
            </p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }}></div>
          <div style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>Coach lagi mikir...</div>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--bg-secondary)' }}></div>
        </div>
      )}
      
      {!analyzed && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'monospace' }}>
          Pilih minimal 1 hero buat mulai analisa.
        </p>
      )}
    </div>
  );
}
