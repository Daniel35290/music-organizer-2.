import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { Track } from './types'
import { loadTracks, saveTracks } from './lib/libraryStorage'
import { Activity, Album, ArrowDownUp, AudioLines, Disc3, Heart, Library, ListMusic, Music2, Plus, Search, Settings2, SlidersHorizontal, Sparkles, Users, X } from 'lucide-react'

const initialTracks: Track[] = [
  { id: 1, title: 'Leão', artist: 'Marília Mendonça', album: 'Decretos Reais', year: 2023, duration: '2:48', liked: true },
  { id: 2, title: 'Infiel', artist: 'Marília Mendonça', album: 'Marília Mendonça', year: 2016, duration: '3:16', liked: true },
  { id: 3, title: 'Eu Sei de Cor', artist: 'Marília Mendonça', album: 'Realidade', year: 2017, duration: '2:58', liked: true },
  { id: 4, title: 'Todo Mundo Vai Sofrer', artist: 'Marília Mendonça', album: 'Todos os Cantos', year: 2019, duration: '2:46', liked: true },
  { id: 5, title: 'Supera', artist: 'Marília Mendonça', album: 'Todos os Cantos', year: 2019, duration: '2:54', liked: true },
  { id: 6, title: 'Graveto', artist: 'Marília Mendonça', album: 'Todos os Cantos', year: 2019, duration: '2:42', liked: true },
  { id: 7, title: 'A Culpa é Dele', artist: 'Marília Mendonça & Maiara & Maraisa', album: 'Agora É Que São Elas 2', year: 2018, duration: '2:55', liked: true, kind: 'Participação' },
  { id: 8, title: 'Silêncio', artist: 'Marília Mendonça', album: 'Todos os Cantos', year: 2019, duration: '2:51', liked: true },
]
const navItems = [
  { label: 'Visão geral', icon: Activity }, { label: 'Minha biblioteca', icon: Library },
  { label: 'Artistas', icon: Users }, { label: 'Álbuns', icon: Album },
  { label: 'Playlists', icon: ListMusic },
]
function App() {
  const [tracks, setTracks] = useState<Track[]>(() => loadTracks(initialTracks))
  const [isSaved, setIsSaved] = useState(true)

  useEffect(() => {
    try {
      saveTracks(tracks)
      setIsSaved(true)
    } catch {
      setIsSaved(false)
    }
  }, [tracks])
  const [active, setActive] = useState('Visão geral')
  const [query, setQuery] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => tracks.filter(t => [t.title, t.artist, t.album].join(' ').toLowerCase().includes(query.toLowerCase())), [tracks, query])
  const artists = new Set(tracks.map(t => t.artist)).size
  const toggleLike = (id: number) => setTracks(items => items.map(t => t.id === id ? { ...t, liked: !t.liked } : t))
  const addTrack = (event: FormEvent) => {
    event.preventDefault()
    if (!title.trim() || !artist.trim()) return
    setTracks(items => [{ id: Math.max(0, ...items.map(t => t.id)) + 1, title: title.trim(), artist: artist.trim(), album: 'Não informado', year: new Date().getFullYear(), duration: '--:--', liked: false }, ...items])
    setTitle(''); setArtist(''); setShowAdd(false); setNotice('Faixa adicionada à biblioteca')
    window.setTimeout(() => setNotice(''), 2600)
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><AudioLines size={22} /></div><span>music<span className="brand-light">organizer</span></span></div>
      <div className="side-label">MENU</div>
      <nav>{navItems.map(item => <button key={item.label} className={active === item.label ? 'nav-item active' : 'nav-item'} onClick={() => setActive(item.label)}><item.icon size={18} />{item.label}</button>)}</nav>
      <div className="side-label collection-label">SUA ORGANIZAÇÃO</div>
      <button className="nav-item" onClick={() => setNotice('A análise de duplicatas será ativada na próxima etapa.')}><Sparkles size={18} />Encontrar duplicatas</button>
      <button className="nav-item" onClick={() => setNotice('As estatísticas detalhadas estão no nosso próximo ciclo.')}><Activity size={18} />Estatísticas</button>
      <div className="sidebar-bottom"><div className="mini-profile"><div className="avatar">MO</div><div><strong>Minha música</strong><small>Biblioteca pessoal</small></div><Settings2 size={17} /></div><div className="version">MUSIC ORGANIZER <span>v0.1.0</span></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> {active}</div><div className="top-actions"><span className="status-dot"></span><span className="local-label">{isSaved ? "Salvo neste dispositivo" : "Falha ao salvar"}</span><button className="icon-button" aria-label="Configurações"><Settings2 size={18}/></button></div></header>
      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow"><span></span> SEU UNIVERSO MUSICAL</div><h1>{active === 'Visão geral' ? 'Sua música, em ordem.' : active}</h1><p>Uma biblioteca mais limpa. Uma experiência mais sua.</p></div><button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={17}/> Adicionar música</button></section>
        <section className="stats-grid">
          <div className="stat-card"><div className="stat-icon purple"><Music2 size={19}/></div><div className="stat-caption">FAIXAS NA BIBLIOTECA</div><div className="stat-number">{tracks.length}<span> faixas</span></div><div className="stat-foot">Sua coleção musical</div></div>
          <div className="stat-card"><div className="stat-icon pink"><Heart size={19}/></div><div className="stat-caption">MÚSICAS FAVORITAS</div><div className="stat-number">{tracks.filter(t => t.liked).length}<span> faixas</span></div><div className="stat-foot">Marcadas por você</div></div>
          <div className="stat-card"><div className="stat-icon blue"><Users size={19}/></div><div className="stat-caption">ARTISTAS</div><div className="stat-number">{artists}<span> artistas</span></div><div className="stat-foot">Na sua biblioteca</div></div>
          <div className="stat-card"><div className="stat-icon green"><Disc3 size={19}/></div><div className="stat-caption">ÁLBUNS</div><div className="stat-number">{new Set(tracks.map(t => t.album)).size}<span> álbuns</span></div><div className="stat-foot">Álbuns identificados</div></div>
        </section>
        <section className="panel library-panel">
          <div className="panel-heading"><div><div className="panel-kicker">COLEÇÃO</div><h2>Suas faixas</h2><p>Gerencie, pesquise e organize sua biblioteca.</p></div><button className="subtle-button" onClick={() => setNotice('Filtros avançados entram na próxima etapa.')}><SlidersHorizontal size={16}/> Filtros</button></div>
          <div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar música, artista ou álbum..."/>{query && <button onClick={() => setQuery('')} aria-label="Limpar busca"><X size={15}/></button>}</div><button className="sort-button" onClick={() => setTracks(items => [...items].reverse())}><ArrowDownUp size={16}/> Ordem</button></div>
          <div className="track-head"><span>#</span><span>TÍTULO</span><span>ÁLBUM</span><span>ANO</span><span>TEMPO</span><span></span></div>
          <div className="track-list">{filtered.map((track, index) => <div className="track-row" key={track.id}><span className="track-index">{String(index + 1).padStart(2, '0')}</span><div className="track-title"><div className="cover"><Music2 size={17}/></div><div><strong>{track.title}</strong><small>{track.artist}{track.kind && <em>{track.kind}</em>}</small></div></div><span className="album-name">{track.album}</span><span className="muted-cell">{track.year}</span><span className="muted-cell">{track.duration}</span><button className={track.liked ? 'heart-button liked' : 'heart-button'} onClick={() => toggleLike(track.id)} aria-label={track.liked ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}><Heart size={17} fill={track.liked ? 'currentColor' : 'none'}/></button></div>)}{filtered.length === 0 && <div className="empty-state">Nenhuma faixa encontrada. Tente outro termo.</div>}</div>
          <div className="table-footer"><span>Exibindo {filtered.length} de {tracks.length} faixas</span><span>Salvamento automático neste dispositivo</span></div>
        </section>
        <footer className="page-footer"><span>Feito para quem leva música a sério.</span><span><span className="footer-dot"></span> Projeto em desenvolvimento</span></footer>
      </div>
    </main>
    {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><form className="modal" onSubmit={addTrack} onClick={e => e.stopPropagation()}><div className="modal-top"><div><div className="panel-kicker">NOVA FAIXA</div><h2>Adicionar à biblioteca</h2></div><button type="button" className="icon-button" onClick={() => setShowAdd(false)}><X size={18}/></button></div><label>Nome da música<input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="Ex.: Leão" required/></label><label>Artista<input value={artist} onChange={e => setArtist(e.target.value)} placeholder="Ex.: Marília Mendonça" required/></label><div className="modal-actions"><button type="button" className="subtle-button" onClick={() => setShowAdd(false)}>Cancelar</button><button className="primary-button" type="submit"><Plus size={16}/> Adicionar faixa</button></div></form></div>}
    {notice && <div className="toast">{notice}<button onClick={() => setNotice('')}><X size={14}/></button></div>}
  </div>
}
export default App