import { forwardRef } from 'react'

interface Props {
  emote: string | null
  onClick: () => void
}

const R = (x: number, y: number, w: number, h: number, fill: string) => (
  <rect x={x} y={y} width={w} height={h} fill={fill} />
)

/** Original 16×22 pixel hero, drawn with SVG rects. */
export const Character = forwardRef<HTMLDivElement, Props>(function Character({ emote, onClick }, ref) {
  const hair = '#2b1d14'
  const skin = '#f3c48c'
  const shirt = 'var(--shirt)'
  const shirtDark = 'var(--shirt-dark)'
  const pants = '#2d3a8c'
  const shoe = '#141414'

  return (
    <div className="hero" ref={ref}>
      {emote && <div className="emote pixel-box">{emote}</div>}
      <button className="hero-btn" onClick={onClick} aria-label="Say hi to the character">
        <svg className="hero-svg" viewBox="0 0 16 22" shapeRendering="crispEdges" aria-hidden>
          <g className="hero-body">
            {/* backpack */}
            {R(1, 9, 3, 6, '#8b5a2b')}
            {R(1, 10, 1, 4, '#6b4220')}
            {/* head */}
            {R(4, 3, 8, 5, skin)}
            {R(4, 0, 8, 1, hair)}
            {R(3, 1, 10, 2, hair)}
            {R(3, 3, 2, 3, hair)}
            {R(12, 3, 1, 1, hair)}
            {R(7, 5, 1, 1, '#1b1b1b')}
            {R(10, 5, 1, 1, '#1b1b1b')}
            {R(9, 7, 2, 1, '#d98e6a')}
            {R(6, 6, 1, 1, '#f7a59a')}
            {/* neck + shirt */}
            {R(7, 8, 2, 1, skin)}
            {R(4, 9, 8, 6, shirt)}
            {R(4, 9, 8, 1, shirtDark)}
            {R(7, 11, 2, 2, '#ffffff')}
            {/* arms */}
            <g className="arm-back">{R(3, 10, 1, 4, shirtDark)}{R(3, 14, 1, 1, skin)}</g>
            <g className="arm-front">{R(12, 10, 1, 4, shirtDark)}{R(12, 14, 1, 1, skin)}</g>
            {R(4, 15, 8, 1, '#222')}
          </g>
          {/* legs: idle frame */}
          <g className="legs legs-a">
            {R(5, 16, 2, 4, pants)}
            {R(9, 16, 2, 4, pants)}
            {R(5, 20, 3, 1, shoe)}
            {R(9, 20, 3, 1, shoe)}
          </g>
          {/* legs: stride frame */}
          <g className="legs legs-b">
            {R(4, 16, 2, 2, pants)}
            {R(3, 18, 2, 2, pants)}
            {R(10, 16, 2, 2, pants)}
            {R(11, 18, 2, 2, pants)}
            {R(2, 20, 3, 1, shoe)}
            {R(11, 20, 3, 1, shoe)}
          </g>
        </svg>
      </button>
      <div className="hero-shadow" />
    </div>
  )
})
