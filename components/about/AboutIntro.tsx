/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import type { Settings } from '@/lib/types'

export default function AboutIntro({ settings }: { settings: Settings }) {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-32 pb-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <span data-reveal="" className="inline-block font-serif text-[26px] italic text-lilac">about.</span>
          <h2 data-reveal="smear" className="mx-auto mt-4 max-w-[980px] text-[clamp(32px,4.4vw,62px)] font-semibold lowercase leading-[1.06] tracking-[-0.04em] text-white">
            i&apos;m rameen, a video editor and motion designer turning raw footage, scripts and ideas into{' '}
            <span className="accent">videos people actually finish.</span>
          </h2>
        </div>
        <div data-reveal="" className="mt-9 max-w-[340px] md:ml-[50%]">
          <p className="text-[15px] leading-relaxed text-mute">
            Over {settings.years}+ years and {settings.projects}+ projects, I&apos;ve learned that a good edit starts with the audience. My
            background in Mass Communication shapes how I cut: who is watching, what they need to understand, and what keeps them there.
          </p>
          <Link href="#contact" className="btn mt-[18px] border border-white/40 px-[18px] py-[9px] text-sm">start a project</Link>
        </div>

        {/* Collage */}
        <div className="relative mt-12 h-[640px] max-md:h-auto max-md:pb-6">
          <div data-reveal="" className="glow-frame absolute left-1/2 top-0 h-[470px] w-[360px] -ml-[180px] overflow-hidden rounded-[18px] max-md:relative max-md:left-auto max-md:mx-auto max-md:ml-auto max-md:h-[420px] max-md:w-full max-md:max-w-[340px]">
            <img src="/images/rameen.jpg" alt="Rameen Fatima" className="h-full w-full object-cover" style={{ objectPosition: '50% 18%' }} />
          </div>
          <div aria-hidden="true" className="fl glow-frame absolute left-[calc(50%-340px)] top-[70px] h-[140px] w-[120px] rounded-[10px] bg-cover bg-center max-md:hidden" style={{ backgroundImage: 'url(/images/about-4.jpg)', animationDuration: '6s' }} />
          <div aria-hidden="true" className="fl glow-frame absolute left-[calc(50%+230px)] top-[250px] h-[130px] w-[130px] rounded-[10px] bg-cover bg-center max-md:hidden" style={{ backgroundImage: 'url(/images/about-2.jpg)', animationDuration: '7.5s', animationDelay: '-2s' }} />
          <div aria-hidden="true" className="fl glow-frame absolute left-[calc(50%+300px)] top-[30px] h-[84px] w-[84px] rounded-[10px] bg-cover bg-center max-md:hidden" style={{ backgroundImage: 'url(/images/about-1.jpg)', animationDuration: '5.5s', animationDelay: '-1s' }} />

          <div className="max-md:mt-10 max-md:grid max-md:grid-cols-2 max-md:gap-6">
            <div data-reveal="" className="flex flex-col border-l border-white/30 pl-5 md:absolute md:left-0 md:top-[300px] md:h-[330px]">
              <div className="text-[clamp(56px,10vw,150px)] font-bold leading-[.9] tracking-[-0.06em] text-white">
                <span data-count={settings.years}>{settings.years}</span>+
              </div>
              <div className="mt-2 text-xl text-[#D4D4D4]">years</div>
              <p className="mt-auto max-w-[230px] pt-6 text-[13px] leading-normal text-mute-2">editing and animating for brands, creators and SaaS teams.</p>
            </div>
            <div data-reveal="" className="z-[2] flex flex-col border-l border-white/30 pl-5 md:absolute md:left-[calc(50%+70px)] md:top-[330px] md:h-[300px]">
              <div className="text-[clamp(56px,10vw,150px)] font-bold leading-[.9] tracking-[-0.06em] text-white [text-shadow:0_10px_40px_rgba(0,0,0,.6)]">
                <span data-count={settings.projects}>{settings.projects}</span>+
              </div>
              <div className="mt-2 text-xl text-[#D4D4D4]">projects</div>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {['premiere pro', 'after effects', `${settings.views} views`].map((p) => (
                  <span key={p} className="whitespace-nowrap rounded-full border border-white/[.16] bg-[#141414]/60 px-3.5 py-2 text-[13px] font-medium text-[#E5E5E5]">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
