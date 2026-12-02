import { useMemo, useState } from 'react'
import seasonCsv from '../../database/LaLiga_Data.csv?raw'
import './App.css'

type Player = {
  name: string
  nation: string
  position: string
  team: string
  age: number
  games: number
  minutes: number
  goals: number
  assists: number
  yellowCards: number
  redCards: number
}

type Page = 'overview' | 'players' | 'clubs'
type Ranking = 'goals' | 'assists' | 'minutes'

function parseCsvRow(row: string) {
  const values: string[] = []
  let value = ''
  let quoted = false

  for (let index = 0; index < row.length; index += 1) {
    const character = row[index]
    if (character === '"' && row[index + 1] === '"' && quoted) {
      value += '"'
      index += 1
    } else if (character === '"') {
      quoted = !quoted
    } else if (character === ',' && !quoted) {
      values.push(value.trim())
      value = ''
    } else {
      value += character
    }
  }

  values.push(value.trim())
  return values
}

function numberValue(value: string | undefined, field: string, player: string) {
  if (value === undefined || value === '') {
    throw new Error(`Missing ${field} for ${player} in LaLiga_Data.csv`)
  }
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid ${field} for ${player} in LaLiga_Data.csv`)
  }
  return parsed
}

const players: Player[] = seasonCsv
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .filter(Boolean)
  .map((row) => {
    const [name, nation, position, team, age, games, minutes, goals, assists, yellowCards, redCards] =
      parseCsvRow(row)

    return {
      name: name ?? '',
      nation: nation ?? '',
      position: position ?? '',
      team: team ?? '',
      age: numberValue(age, 'age', name ?? 'unknown player'),
      games: numberValue(games, 'games', name ?? 'unknown player'),
      minutes: numberValue(minutes, 'minutes', name ?? 'unknown player'),
      goals: numberValue(goals, 'goals', name ?? 'unknown player'),
      assists: numberValue(assists, 'assists', name ?? 'unknown player'),
      yellowCards: numberValue(yellowCards, 'yellow cards', name ?? 'unknown player'),
      redCards: numberValue(redCards, 'red cards', name ?? 'unknown player'),
    }
  })

const numberFormat = new Intl.NumberFormat('en')

type PlayerPortraitData = {
  image: string
  source: string
  artist: string
  license: string
  licenseUrl: string
}

const playerPortraits: Record<string, PlayerPortraitData> = {
  'Kylian Mbappé': {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Kylian_Mbapp%C3%A9_%28cropped%29.jpg/330px-Kylian_Mbapp%C3%A9_%28cropped%29.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Kylian_Mbapp%C3%A9_(cropped).jpg',
    artist: 'Zo Yout',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Robert Lewandowski': {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Robert_Lewandowski_FCB.jpg/330px-Robert_Lewandowski_FCB.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Robert_Lewandowski_FCB.jpg',
    artist: 'Uwe Bassenhoff',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  'Vinicius Júnior': {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Vinicius_Jr_2018_%28cropped%29.jpg/330px-Vinicius_Jr_2018_%28cropped%29.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Vinicius_Jr_2018_(cropped).jpg',
    artist: 'All-Pro Reels',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  'Lamine Yamal': {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Lamine_Yamal_in_2025_%28cropped%29.jpg/330px-Lamine_Yamal_in_2025_%28cropped%29.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Lamine_Yamal_in_2025_(cropped).jpg',
    artist: 'Biso',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  'Jude Bellingham': {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg/330px-Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Jude_Bellingham_England_v_Ghana_23_June_2026-061_(cropped).jpg',
    artist: 'Bryan Berlin / WikiPortraits',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  Pedri: {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Pedri_%28cropped%29.jpg/330px-Pedri_%28cropped%29.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Pedri_(cropped).jpg',
    artist: 'Biso',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  Raphinha: {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Brazil_World_Cup_Roster_Brazil_V_Morocco_13_June_2026-72_%28Raphinha%29.jpg/330px-Brazil_World_Cup_Roster_Brazil_V_Morocco_13_June_2026-72_%28Raphinha%29.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Brazil_World_Cup_Roster_Brazil_V_Morocco_13_June_2026-72_(Raphinha).jpg',
    artist: 'Bryan Berlin / WikiPortraits',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'Antoine Griezmann': {
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Antoine_Griezmann_2018.jpg/330px-Antoine_Griezmann_2018.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Antoine_Griezmann_2018.jpg',
    artist: 'Kirill Venediktov',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
}

function PlayerAvatar({ name, size }: { name: string; size: 'table' | 'chart' | 'spotlight' }) {
  const [imageFailed, setImageFailed] = useState(false)
  const portrait = playerPortraits[name]
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('')

  if (!portrait || imageFailed) {
    return <span className={`player-avatar avatar-${size} avatar-fallback`} aria-label={name}>{initials}</span>
  }

  return (
    <a
      className={`player-avatar avatar-${size}`}
      href={portrait.source}
      target="_blank"
      rel="noreferrer"
      title={`${name}. Photo by ${portrait.artist}, ${portrait.license}. View image source.`}
      aria-label={`${name} photo by ${portrait.artist}, licensed ${portrait.license}`}
    >
      <img src={portrait.image} alt={name} loading="lazy" onError={() => setImageFailed(true)} />
    </a>
  )
}

function Icon({ name }: { name: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  if (name === 'ball') {
    return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="m12 7 3 2 1 4-4 3-4-3 1-4zM12 7V3M7 9 4 7m12 2 4-2m-8 9v5m4-8 4 1m-12-1-4 1" /></svg>
  }
  if (name === 'overview') {
    return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg>
  }
  if (name === 'players') {
    return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20zM16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V20h-3" /></svg>
  }
  if (name === 'clubs') {
    return <svg {...common}><path d="M12 3 4 6v5c0 5 3.4 8.3 8 10 4.6-1.7 8-5 8-10V6z" /><path d="m9 12 2 2 4-4" /></svg>
  }
  if (name === 'search') {
    return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
  }
  if (name === 'arrow') {
    return <svg {...common}><path d="M7 17 17 7M7 7h10v10" /></svg>
  }
  return <svg {...common}><path d="M4 19V5M4 19h16M8 15l4-4 3 2 5-6" /></svg>
}

function App() {
  const [page, setPage] = useState<Page>('overview')
  const [ranking, setRanking] = useState<Ranking>('goals')
  const [search, setSearch] = useState('')
  const [positionFilter, setPositionFilter] = useState('All positions')

  const teams = useMemo(() => {
    const byTeam = new Map<string, { name: string; players: number; goals: number; assists: number; minutes: number }>()
    for (const player of players) {
      const current = byTeam.get(player.team) ?? {
        name: player.team,
        players: 0,
        goals: 0,
        assists: 0,
        minutes: 0,
      }
      current.players += 1
      current.goals += player.goals
      current.assists += player.assists
      current.minutes += player.minutes
      byTeam.set(player.team, current)
    }
    return [...byTeam.values()].sort((a, b) => b.goals - a.goals)
  }, [])

  const totalGoals = players.reduce((total, player) => total + player.goals, 0)
  const totalAssists = players.reduce((total, player) => total + player.assists, 0)
  const totalMinutes = players.reduce((total, player) => total + player.minutes, 0)
  const topScorers = [...players].sort((a, b) => b.goals - a.goals || b.assists - a.assists).slice(0, 5)

  const filteredPlayers = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return players
      .filter((player) => {
        const matchesSearch = !query || [player.name, player.team, player.nation].some((value) =>
          value.toLocaleLowerCase().includes(query),
        )
        const matchesPosition = positionFilter === 'All positions' || player.position.includes(positionFilter)
        return matchesSearch && matchesPosition
      })
      .sort((a, b) => b[ranking] - a[ranking] || b.goals - a.goals)
  }, [positionFilter, ranking, search])

  const pageTitle = page === 'players' ? 'Player directory' : page === 'clubs' ? 'Club statistics' : 'Season overview'
  const spotlightPlayer = topScorers[0]
  const spotlightPortrait = spotlightPlayer ? playerPortraits[spotlightPlayer.name] : undefined

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" type="button" onClick={() => setPage('overview')} aria-label="Liga Lens home">
          <span className="brand-mark"><span /></span>
          <span className="brand-copy">liga<span>lens</span><small>SEASON 24/25</small></span>
        </button>

        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {([
            ['overview', 'Overview'],
            ['players', 'Players'],
            ['clubs', 'Clubs'],
          ] as const).map(([id, label]) => (
            <button
              className={`nav-item ${page === id ? 'active' : ''}`}
              key={id}
              onClick={() => setPage(id)}
              type="button"
            >
              <Icon name={id} />
              <span>{label}</span>
              {page === id && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="season-card">
            <span className="season-kicker"><span className="live-dot" /> SEASON ARCHIVE</span>
            <strong>La Liga</strong>
            <span>2024 — 2025</span>
            <div className="season-progress"><span /></div>
            <small>Full season data</small>
          </div>
          <div className="sidebar-footer"><span className="footer-ball">◉</span> THE BEAUTIFUL GAME, BY THE NUMBERS</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>LEAGUES</span><span className="crumb-slash">/</span><strong>LA LIGA</strong><span className="crumb-slash">/</span><span>2024–25</span></div>
          <div className="topbar-right">
            <span className="season-pill"><span /> FINAL SEASON DATA</span>
            <div className="avatar">LL</div>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> SPAIN · FIRST DIVISION</div>
              <h1>{pageTitle}<span className="title-period">.</span></h1>
              <p className="heading-subtitle">
                {page === 'overview' && 'Every moment, every metric. The 2024–25 season at a glance.'}
                {page === 'players' && 'Explore the players who made the 2024–25 season.'}
                {page === 'clubs' && 'A closer look at every club, measured by the numbers.'}
              </p>
            </div>
            <div className="season-select"><span className="select-label">SEASON</span><strong>2024 / 25</strong></div>
          </section>

          {page === 'overview' && (
            <>
              <section className="stat-grid" aria-label="Season totals">
                <article className="stat-card stat-card-primary">
                  <div className="stat-card-head"><span className="stat-icon"><Icon name="ball" /></span><span className="stat-label">TOTAL GOALS</span><span className="stat-trend">SEASON</span></div>
                  <div className="stat-value">{numberFormat.format(totalGoals)}</div>
                  <div className="stat-foot"><span>Across {teams.length} clubs</span><span className="stat-foot-arrow">↗</span></div>
                  <div className="card-sparkline"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                </article>
                <article className="stat-card">
                  <div className="stat-card-head"><span className="stat-icon assist-icon">↗</span><span className="stat-label">TOTAL ASSISTS</span></div>
                  <div className="stat-value">{numberFormat.format(totalAssists)}</div>
                  <div className="stat-foot"><span>Creative moments</span><span className="muted-foot">2024–25</span></div>
                  <div className="stat-accent accent-mint" />
                </article>
                <article className="stat-card">
                  <div className="stat-card-head"><span className="stat-icon minutes-icon">◷</span><span className="stat-label">MINUTES PLAYED</span></div>
                  <div className="stat-value">{numberFormat.format(totalMinutes)}</div>
                  <div className="stat-foot"><span>Every minute counts</span><span className="muted-foot">2024–25</span></div>
                  <div className="stat-accent accent-gold" />
                </article>
                <article className="stat-card">
                  <div className="stat-card-head"><span className="stat-icon players-icon"><Icon name="players" /></span><span className="stat-label">PLAYERS TRACKED</span></div>
                  <div className="stat-value">{numberFormat.format(players.length)}</div>
                  <div className="stat-foot"><span>Across the league</span><span className="muted-foot">{teams.length} clubs</span></div>
                  <div className="stat-accent accent-violet" />
                </article>
              </section>

              <section className="insights-grid">
                <article className="panel scorers-panel">
                  <div className="panel-heading">
                    <div><span className="panel-kicker">THE FINISHERS</span><h2>Top scorers</h2></div>
                    <button className="text-link" type="button" onClick={() => { setPage('players'); setRanking('goals') }}>VIEW ALL <Icon name="arrow" /></button>
                  </div>
                  <div className="chart-legend"><span><i className="legend-goals" /> GOALS</span><span><i className="legend-assists" /> ASSISTS</span></div>
                  <div className="scorer-chart">
                    {topScorers.map((player, index) => {
                      const maxContributions = Math.max(
                        1,
                        ...topScorers.map((scorer) => scorer.goals + scorer.assists),
                      )
                      return (
                        <div className="bar-row" key={`${player.name}-${player.team}`}>
                          <span className="bar-rank">{String(index + 1).padStart(2, '0')}</span>
                          <PlayerAvatar name={player.name} size="chart" />
                          <div className="bar-player"><strong>{player.name}</strong><span>{player.team}</span></div>
                          <div className="bar-track">
                            <span className="bar-goals" style={{ width: `${(player.goals / maxContributions) * 100}%` }} />
                            <span className="bar-assists" style={{ width: `${(player.assists / maxContributions) * 100}%` }} />
                          </div>
                          <span className="bar-total">{player.goals}<small>G</small></span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="chart-scale"><span>0</span><span>GOALS + ASSISTS</span><span>{Math.max(0, ...topScorers.map((player) => player.goals + player.assists))}</span></div>
                </article>

                <article className="panel clubs-panel">
                  <div className="panel-heading">
                    <div><span className="panel-kicker">CLUB PERFORMANCE</span><h2>Most goals scored</h2></div>
                    <button className="icon-button" aria-label="View all clubs" type="button" onClick={() => setPage('clubs')}><Icon name="arrow" /></button>
                  </div>
                  <div className="club-list">
                    {teams.slice(0, 5).map((team, index) => (
                      <div className="club-row" key={team.name}>
                        <span className={`club-crest crest-${index}`}>{team.name.slice(0, 1)}</span>
                        <div className="club-meta"><strong>{team.name}</strong><span>{team.players} players</span></div>
                        <div className="club-bar-track"><span style={{ width: `${(team.goals / (teams[0]?.goals || 1)) * 100}%` }} /></div>
                        <strong className="club-goals">{team.goals}</strong>
                      </div>
                    ))}
                  </div>
                  <button className="all-clubs-link" type="button" onClick={() => setPage('clubs')}>EXPLORE ALL {teams.length} CLUBS <span>→</span></button>
                </article>
              </section>

              <section className="feature-banner">
                <figure className="spotlight-photo">
                  <PlayerAvatar name={spotlightPlayer?.name ?? ''} size="spotlight" />
                  {spotlightPlayer && spotlightPortrait && (
                    <figcaption className="spotlight-credit">
                      Photo by {spotlightPortrait.artist}
                      {' · '}
                      <a href={spotlightPortrait.licenseUrl} target="_blank" rel="noreferrer">
                        {spotlightPortrait.license}
                      </a>
                    </figcaption>
                  )}
                </figure>
                <div className="banner-copy">
                  <span className="banner-label"><span /> PLAYER SPOTLIGHT</span>
                  <h2>{topScorers[0]?.name ?? 'Season leaders'}<span>.</span></h2>
                  <p>{topScorers[0]?.team ?? 'La Liga'} <span>·</span> {topScorers[0]?.position.replace(/\s*\([^)]*\)/, '') ?? 'Forward'} <span>·</span> {topScorers[0]?.age ?? '—'} years old</p>
                  <button className="banner-button" type="button" onClick={() => { setSearch(topScorers[0]?.name ?? ''); setPage('players') }}>EXPLORE PLAYER <span>↗</span></button>
                </div>
                <div className="banner-stats">
                  <div><strong>{topScorers[0]?.goals ?? 0}</strong><span>GOALS</span></div>
                  <div><strong>{topScorers[0]?.assists ?? 0}</strong><span>ASSISTS</span></div>
                  <div><strong>{numberFormat.format(topScorers[0]?.minutes ?? 0)}</strong><span>MINUTES</span></div>
                </div>
                <div className="banner-orbit orbit-one" /><div className="banner-orbit orbit-two" /><div className="banner-watermark">LL</div>
              </section>
            </>
          )}

          {page === 'players' && (
            <section className="panel directory-panel">
              <div className="panel-heading directory-heading">
                <div><span className="panel-kicker">PLAYER DATABASE</span><h2>Every player, every stat</h2></div>
                <span className="results-count">{filteredPlayers.length} PLAYERS</span>
              </div>
              <div className="directory-controls">
                <label className="search-field"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search player, club, or country" /></label>
                <select value={positionFilter} onChange={(event) => setPositionFilter(event.target.value)} aria-label="Filter by position">
                  <option>All positions</option><option>Forward</option><option>Midfielder</option><option>Defender</option><option>Goalkeeper</option>
                </select>
                <select value={ranking} onChange={(event) => setRanking(event.target.value as Ranking)} aria-label="Sort players by">
                  <option value="goals">Goals</option><option value="assists">Assists</option><option value="minutes">Minutes played</option>
                </select>
              </div>
              <div className="table-scroll">
                <table className="player-table">
                  <thead><tr><th>PLAYER</th><th>CLUB</th><th>POS.</th><th>AGE</th><th>APPS</th><th>MINUTES</th><th>GOALS</th><th>ASSISTS</th></tr></thead>
                  <tbody>
                    {filteredPlayers.slice(0, 100).map((player, index) => (
                      <tr key={`${player.name}-${player.team}`}>
                        <td><span className="player-number">{String(index + 1).padStart(2, '0')}</span><PlayerAvatar name={player.name} size="table" /><span className="player-table-name"><strong>{player.name}</strong><small>{player.nation}</small></span></td>
                        <td>{player.team}</td><td><span className="position-pill">{player.position.replace(/\s*\([^)]*\)/, '')}</span></td>
                        <td>{player.age}</td><td>{player.games}</td><td>{numberFormat.format(player.minutes)}</td><td className="table-stat">{player.goals}</td><td>{player.assists}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredPlayers.length === 0 && <div className="empty-state">No players match your search. Try another name, club, or position.</div>}
                {filteredPlayers.length > 100 && <div className="table-note">Showing the top 100 players. Refine your search to see more.</div>}
              </div>
            </section>
          )}

          {page === 'clubs' && (
            <section className="panel directory-panel">
              <div className="panel-heading directory-heading">
                <div><span className="panel-kicker">CLUB DATABASE</span><h2>All clubs, compared</h2></div>
                <span className="results-count">{teams.length} CLUBS</span>
              </div>
              <div className="table-scroll">
                <table className="player-table clubs-table">
                  <thead><tr><th>CLUB</th><th>PLAYERS</th><th>GOALS</th><th>ASSISTS</th><th>MINUTES</th><th>GOALS / PLAYER</th></tr></thead>
                  <tbody>
                    {teams.map((team, index) => (
                      <tr key={team.name}>
                        <td><span className={`club-crest crest-${index % 5}`}>{team.name.slice(0, 1)}</span><strong>{team.name}</strong></td>
                        <td>{team.players}</td><td className="table-stat">{team.goals}</td><td>{team.assists}</td><td>{numberFormat.format(team.minutes)}</td><td>{(team.goals / team.players).toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <details className="photo-credits">
            <summary>PLAYER PHOTO CREDITS &amp; LICENSES ({Object.keys(playerPortraits).length})</summary>
            <ul>
              {Object.entries(playerPortraits).map(([name, portrait]) => (
                <li key={name}>
                  <strong>{name}</strong> — Photo by {portrait.artist}.{' '}
                  <a href={portrait.source} target="_blank" rel="noreferrer">Source</a>
                  {' · '}
                  <a href={portrait.licenseUrl} target="_blank" rel="noreferrer">{portrait.license}</a>
                </li>
              ))}
            </ul>
          </details>
          <footer className="page-footer"><span>DATA SOURCE <strong>LA LIGA 2024–25 PLAYER STATS</strong></span><span>BUILT FOR THE LOVE OF THE GAME <i>✳</i></span></footer>
        </div>
      </main>
    </div>
  )
}

export default App
