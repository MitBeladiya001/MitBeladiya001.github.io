import type { CSSProperties } from 'react'
import type { Project } from '../data/profile'

/* All art below is original, built from SVG rects and CSS. */

const px = (x: number, y: number, w: number, h: number, fill: string, key?: string | number) => (
  <rect key={key} x={x} y={y} width={w} height={h} fill={fill} />
)

export function House({ active, name }: { active: boolean; name: string }) {
  return (
    <div className={`prop house ${active ? 'is-active' : ''}`}>
      <div className="smoke">
        <span /><span /><span />
      </div>
      <svg viewBox="0 0 60 52" width="240" height="208" shapeRendering="crispEdges" aria-hidden>
        {px(40, 4, 6, 12, '#7a4a3a')}
        {px(39, 3, 8, 2, '#5a3428')}
        {/* roof */}
        <polygon points="2,24 30,6 58,24" fill="#d64541" />
        <polygon points="6,24 30,9 54,24" fill="#e85d4f" />
        {px(2, 23, 56, 3, '#9e2f2a')}
        {/* walls */}
        {px(6, 26, 48, 26, '#f4e3c1')}
        {px(6, 26, 48, 2, '#d9c29a')}
        {/* door */}
        {px(26, 34, 9, 18, '#6b3f22')}
        {px(27, 35, 7, 16, '#8b5530')}
        {px(32, 43, 1, 2, '#ffd166')}
        {/* windows */}
        {px(11, 32, 10, 9, '#5a3a22')}
        {px(12, 33, 8, 7, 'var(--window)')}
        {px(15, 33, 1, 7, '#5a3a22')}
        {px(12, 36, 8, 1, '#5a3a22')}
        {px(40, 32, 10, 9, '#5a3a22')}
        {px(41, 33, 8, 7, 'var(--window)')}
        {px(44, 33, 1, 7, '#5a3a22')}
        {px(41, 36, 8, 1, '#5a3a22')}
        {/* flower boxes */}
        {px(11, 41, 10, 2, '#6b4220')}
        {px(12, 40, 2, 1, '#ff6b9d')}
        {px(16, 40, 2, 1, '#ffd166')}
        {px(40, 41, 10, 2, '#6b4220')}
        {px(43, 40, 2, 1, '#ff6b9d')}
        {px(47, 40, 2, 1, '#9b5de5')}
      </svg>
      <div className="mailbox">
        <div className="mailbox-box">{name.split(' ')[0]}</div>
        <div className="mailbox-post" />
      </div>
    </div>
  )
}

export function Forge({ active }: { active: boolean }) {
  return (
    <div className={`prop forge ${active ? 'is-active' : ''}`}>
      <div className="sign-board">SKILL FORGE</div>
      <svg viewBox="0 0 64 48" width="256" height="192" shapeRendering="crispEdges" aria-hidden>
        {/* furnace */}
        {px(4, 8, 26, 40, '#5d5d6e')}
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 3 }).map((__, c) => px(4 + c * 9 + (r % 2 ? 4 : 0), 8 + r * 8, 8, 7, r % 2 ? '#6e6e80' : '#535364', `${r}-${c}`)),
        )}
        {px(9, 28, 16, 14, '#2b1a12')}
        <g className="fire">
          {px(11, 34, 12, 8, '#ff6b35')}
          {px(13, 31, 8, 6, '#ffa62b')}
          {px(15, 29, 4, 5, '#ffe066')}
        </g>
        {px(12, 0, 10, 8, '#4a4a58')}
        {/* anvil */}
        {px(36, 30, 24, 5, '#3d3d4a')}
        {px(32, 30, 6, 3, '#3d3d4a')}
        {px(42, 35, 12, 6, '#2e2e38')}
        {px(38, 41, 20, 7, '#3d3d4a')}
        {px(37, 30, 22, 1, '#7a7a90')}
        {/* hammer */}
        <g className="hammer">
          {px(46, 14, 2, 14, '#8b5a2b')}
          {px(42, 11, 10, 5, '#9aa0b5')}
        </g>
      </svg>
    </div>
  )
}

const GEM_COLORS = ['#ff6b6b', '#ffd166', '#06d6a0', '#4cc9f0', '#9b5de5', '#f15bb5', '#fee440', '#00f5d4', '#ff9f1c', '#80ed99']

export function Gem({ name, group, index, got }: { name: string; group: string; index: number; got: boolean }) {
  const color = GEM_COLORS[index % GEM_COLORS.length]
  return (
    <div className={`prop gem-wrap ${got ? 'got' : ''}`} style={{ '--gem': color, '--delay': `${(index % 5) * 0.25}s` } as CSSProperties}>
      <div className="gem-label">
        {name}
        <span className="gem-stars">{group}</span>
      </div>
      <div className="gem" />
      <div className="gem-plus">+{name}</div>
    </div>
  )
}

export function Tower({ project, index, active }: { project: Project; index: number; active: boolean }) {
  const color = project.color ?? '#7b6cf6'
  const height = 260 + ((index * 73) % 3) * 70
  return (
    <div className={`prop tower ${active ? 'is-active' : ''}`} style={{ '--tower': color, '--h': `${height}px` } as CSSProperties}>
      <div className="tower-antenna"><span /></div>
      <div className="tower-sign">{project.name}</div>
      <div className="tower-body">
        <div className="tower-windows" />
        <div className="tower-door" />
      </div>
      <div className="tower-number">#{String(index + 1).padStart(2, '0')}</div>
    </div>
  )
}

export function Signpost({ year, kind, active }: { year: string; kind: 'education' | 'work'; active: boolean }) {
  return (
    <div className={`prop signpost ${active ? 'is-active' : ''}`}>
      <div className="signpost-board">
        <span className="signpost-icon">{kind === 'education' ? '🎓' : '💼'}</span>
        {year}
      </div>
      <div className="signpost-pole" />
    </div>
  )
}

export function Trophy({ active }: { active: boolean }) {
  return (
    <div className={`prop trophy ${active ? 'is-active' : ''}`}>
      <div className="sparkles"><i /><i /><i /></div>
      <svg viewBox="0 0 24 34" width="96" height="136" shapeRendering="crispEdges" aria-hidden>
        {px(6, 0, 12, 2, '#ffe27a')}
        {px(5, 2, 14, 8, '#ffd23f')}
        {px(7, 10, 10, 3, '#f4b400')}
        {px(9, 13, 6, 2, '#d49a00')}
        {px(1, 3, 4, 2, '#ffd23f')}
        {px(1, 5, 2, 3, '#ffd23f')}
        {px(19, 3, 4, 2, '#ffd23f')}
        {px(21, 5, 2, 3, '#ffd23f')}
        {px(7, 3, 2, 5, '#fff3b0')}
        {px(10, 15, 4, 3, '#d49a00')}
        {px(7, 18, 10, 2, '#b07d00')}
        {/* pedestal */}
        {px(3, 20, 18, 14, '#6c5ce7')}
        {px(3, 20, 18, 2, '#8e7ff5')}
        {px(5, 24, 14, 6, '#5546c9')}
      </svg>
    </div>
  )
}

export function Portal({ active }: { active: boolean }) {
  return (
    <div className={`prop portal ${active ? 'is-active' : ''}`}>
      <div className="sign-board">CONTACT</div>
      <div className="portal-arch">
        <div className="portal-swirl" />
        <div className="portal-glow" />
      </div>
      <div className="portal-steps" />
    </div>
  )
}

/* ─── decoration ─── */

export function Tree({ variant }: { variant: number }) {
  const leaf = ['#2d8a4e', '#3aa35f', '#25774a'][variant % 3]
  const leafHi = ['#48b86a', '#5cc77a', '#3c9a5f'][variant % 3]
  return (
    <svg className="decor" viewBox="0 0 20 30" width="100" height="150" shapeRendering="crispEdges" aria-hidden>
      {px(8, 18, 4, 12, '#6b4220')}
      {px(9, 18, 1, 12, '#8b5a2b')}
      {px(3, 6, 14, 12, leaf)}
      {px(5, 2, 10, 4, leaf)}
      {px(1, 10, 18, 6, leaf)}
      {px(5, 4, 4, 3, leafHi)}
      {px(3, 9, 4, 3, leafHi)}
      {px(12, 12, 3, 2, '#1f6b3c')}
    </svg>
  )
}

export function Bush({ flower }: { flower: string }) {
  return (
    <svg className="decor" viewBox="0 0 16 8" width="64" height="32" shapeRendering="crispEdges" aria-hidden>
      {px(1, 2, 14, 6, '#3aa35f')}
      {px(3, 0, 10, 3, '#48b86a')}
      {px(4, 1, 2, 1, flower)}
      {px(10, 3, 2, 1, flower)}
      {px(7, 5, 2, 1, flower)}
    </svg>
  )
}

export function Lamp() {
  return (
    <div className="lamp">
      <div className="lamp-light" />
      <div className="lamp-head" />
      <div className="lamp-pole" />
    </div>
  )
}
