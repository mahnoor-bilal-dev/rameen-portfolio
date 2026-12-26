const T = 10
const PATH =
  'M0 210 C36 170 66 90 110 90 C198 90 242 330 330 330 C418 330 462 90 550 90 C638 90 682 330 770 330 C858 330 902 90 990 90 C1034 90 1064 170 1100 210'

const NODES = [
  { x: 110, y: 90, label: 'Cut', color: '#9999FF', bg: '#0B0B4A', icon: <span className="text-2xl font-bold text-[#9999FF]">Pr</span> },
  { x: 330, y: 330, label: 'Motion', color: '#D291FF', bg: '#160B4A', icon: <span className="text-2xl font-bold text-[#D291FF]">Ae</span> },
  {
    x: 550, y: 90, label: 'Colour', color: '#FFB020', bg: '#1E1E1E',
    icon: (
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <circle cx="17" cy="11" r="7" fill="#E5484D" />
        <circle cx="11" cy="21" r="7" fill="#3E8EF7" opacity=".95" />
        <circle cx="23" cy="21" r="7" fill="#F5C443" opacity=".95" />
      </svg>
    ),
  },
  {
    x: 770, y: 330, label: 'Sound', color: '#2FD1B5', bg: '#00332E',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2FD1B5" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" />
      </svg>
    ),
  },
  {
    x: 990, y: 90, label: 'Delivery', color: '#FFFFFF', bg: '#1E1E1E',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
        <path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
      </svg>
    ),
  },
]

export default function Process() {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-28 pb-36">
      <div className="text-center">
        <span data-reveal="" className="inline-block text-sm font-medium text-[#B98CF5]">How I work</span>
        <h2 data-reveal="smear" className="mx-auto mt-3.5 max-w-[1100px] text-[clamp(36px,4.8vw,68px)] font-semibold leading-[1.04] tracking-[-0.045em]">
          <span className="text-mute-3">From raw footage</span> <span className="grad">to final cut.</span>
        </h2>
      </div>
      <ol className="sr-only">
        {NODES.map((n) => <li key={n.label}>{n.label}</li>)}
      </ol>
      <div data-reveal="" className="relative mx-auto mt-24 max-w-[1100px] [aspect-ratio:1100/420]" aria-hidden="true">
        <svg viewBox="0 0 1100 420" width="100%" height="100%" className="absolute inset-0 overflow-visible">
          <defs>
            <linearGradient id="wg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1100" y2="0">
              <stop offset="0" stopColor="#7FD1FF" />
              <stop offset=".35" stopColor="#9A5CF0" />
              <stop offset=".65" stopColor="#E26BFF" />
              <stop offset="1" stopColor="#FFB36B" />
            </linearGradient>
            <filter id="wglow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
            <filter id="dglow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="5" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <path d={PATH} stroke="rgba(255,255,255,.14)" strokeWidth="2" fill="none" />
          {[{ w: 12, f: 'url(#wglow)', o: 0.8 }, { w: 3.5, f: undefined, o: 1 }].map((p, i) => (
            <path key={i} d={PATH} pathLength={1000} stroke="url(#wg)" strokeWidth={p.w} fill="none" strokeLinecap="round" filter={p.f} opacity={p.o} strokeDasharray="150 1150" strokeDashoffset="150">
              <animate attributeName="stroke-dashoffset" from="150" to="-1000" dur={`${T}s`} repeatCount="indefinite" />
            </path>
          ))}
          <circle r="6" fill="#FFFFFF" filter="url(#dglow)">
            <animateMotion dur={`${T}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.8696;1" calcMode="linear" path={PATH} />
            <animate attributeName="opacity" dur={`${T}s`} repeatCount="indefinite" values="1;1;0;0" keyTimes="0;0.86;0.87;1" />
          </circle>
        </svg>
        {NODES.map((n, i) => {
          const delay = (((0.5 + i) / 5 / 1.15) * T - 0.2).toFixed(2)
          const up = n.y < 210
          return (
            <div
              key={n.label}
              className="node absolute -ml-[33px] -mt-[33px] flex h-[66px] w-[66px] items-center justify-center rounded-[18px] border-[1.5px] border-white/[.12] max-sm:scale-75"
              style={{ ['--c' as string]: n.color, left: `${(n.x / 11).toFixed(3)}%`, top: `${(n.y / 4.2).toFixed(3)}%`, background: n.bg, animationDelay: `${delay}s` }}
            >
              {n.icon}
              <span
                className={`nlab absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[17px] font-semibold max-sm:text-sm ${up ? 'bottom-[calc(100%+14px)]' : 'top-[calc(100%+14px)]'}`}
                style={{ animationDelay: `${delay}s` }}
              >
                {n.label}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
