import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import heroesData from '../data/heroes.json';

export default function Library() {
  const [activeFilter, setActiveFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const roles = ['Tank', 'Fighter', 'Assassin', 'Mage', 'Marksman', 'Support'];

  const filteredHeroes = useMemo(() => {
    return heroesData.filter(hero => {
      const matchRole = activeFilter ? hero.role === activeFilter : true;
      const matchSearch = hero.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchRole && matchSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="library-container">
      <header className="header" style={{ padding: '20px 0', marginBottom: '20px' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Hero Library</div>
        <div className="header-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '6px', height: '6px', backgroundColor: '#fff' }}></div>
          SYS.DATA
        </div>
      </header>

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

      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginBottom: '24px', paddingBottom: '4px' }}>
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', paddingBottom: '40px' }}>
        {filteredHeroes.map(hero => (
          <div key={hero.id} className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ height: '80px', backgroundColor: '#222', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontWeight: 'bold' }}>{hero.name}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Role</span>
              <span style={{ color: '#fff' }}>{hero.role}</span>
            </div>
          </div>
        ))}
      </div>
      
      {filteredHeroes.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '40px' }}>
          Hero ga ketemu bro.
        </div>
      )}
    </div>
  );
}
