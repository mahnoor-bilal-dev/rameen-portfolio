import Link from 'next/link'

const IMAGES = [1, 2, 3, 4, 5].map((n) => `/images/about-${n}.jpg`)
// x, y, rotateX, rotateY, width, height
const SPOTS = [
  [-560, -40, 0, 72, 230, 280], [560, -20, 0, -72, 230, 280], [-610, 200, 0, 72, 200, 200], [610, 190, 0, -72, 200, 240],
  [-180, -330, -72, 0, 230, 230], [200, -330, -72, 0, 260, 200], [-220, 330, 72, 0, 230, 260], [230, 330, 72, 0, 260, 230],
  [-560, -230, 0, 72, 180, 180], [560, -240, 0, -72, 180, 220],
]

export default function TunnelHero() {
  return (
    <section className="relative isolate h-[760px] overflow-hidden max-sm:h-[620px]">
      <div aria-hidden="true" className="absolute inset-0 -z-20" style={{ background: 'radial-gradient(45% 55% at 50% 50%, rgba(154,92,240,.2), transparent 70%)' }} />
      <svg aria-hidden="true" width="100%" height="100%" viewBox="0 0 1440 760" preserveAspectRatio="none" className="absolute inset-0 -z-10" fill="none">
        <path d="M0 0 320 155M1440 0 1120 155M0 760 320 605M1440 760 1120 605M0 120H1440M0 640H1440M720 0V155M720 605V760" stroke="rgba(255,255,255,.14)" vectorEffect="non-scaling-stroke" />
        <rect x="320" y="155" width="800" height="450" stroke="rgba(255,255,255,.14)" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="stage max-sm:scale-[.6]" aria-hidden="true">
        {SPOTS.map(([x, y, rx, ry, w, h], i) => (
          <div
            key={i}
            className="tun"
            style={{
              ['--x' as string]: `${x}px`,
              ['--y' as string]: `${y}px`,
              ['--rx' as string]: `${rx}deg`,
              ['--ry' as string]: `${ry}deg`,
              ['--w' as string]: `${w}px`,
              ['--h' as string]: `${h}px`,
              ['--op' as string]: i % 3 === 0 ? 1 : 0.85,
              backgroundColor: '#111',
              backgroundImage: `url(${IMAGES[i % IMAGES.length]})`,
              animationDelay: `${-i * 1.5}s`,
            }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 z-[1] -ml-[490px] -mt-[280px] h-[560px] w-[980px]" style={{ background: 'radial-gradient(closest-side, rgba(20,20,20,.95), rgba(20,20,20,.75) 55%, transparent)' }} />
      <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center px-6 text-center">
        <span className="pill up"><span className="dotp" />About me</span>
        <h1 className="mt-5 text-[clamp(44px,5.4vw,78px)] font-semibold leading-[1.02] tracking-[-0.045em]">
          <span className="wd text-mute-2" style={{ animationDelay: '.1s' }}>Editor first.</span>
          <br />
          <span className="wd accent" style={{ animationDelay: '.3s' }}>Storyteller always.</span>
        </h1>
        <div className="up mt-9 flex flex-wrap items-center justify-center gap-5" style={{ animationDelay: '.5s' }}>
          <Link href="#contact" className="btn btn-primary shine px-6 py-3.5 text-[15px]">Start a project</Link>
          <Link href="/work" className="hl text-[15px] font-medium text-[#D4D4D4]">See my work →</Link>
        </div>
      </div>
    </section>
  )
}
