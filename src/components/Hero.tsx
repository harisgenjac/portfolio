import { about, links } from '../content'
import { ArrowUpRight, GitHubIcon, GmailIcon, LinkedInIcon, Sparkle } from './icons'

const circle = 'flex h-11 w-11 items-center justify-center rounded-full no-underline'

export function Hero() {
  return (
    <div className="border-[1.5px] border-ink">
      {/* Headline */}
      <section className="relative flex min-h-[560px] flex-wrap overflow-hidden border-b-[1.5px] border-ink">
        <div className="grain" />
        <div className="relative flex min-w-0 flex-[3_1_520px] flex-col justify-center px-[clamp(20px,4vw,48px)] py-[clamp(32px,5vw,56px)]">
          <h1 className="m-0 whitespace-nowrap text-[clamp(48px,7.4vw,96px)] font-medium leading-[0.98] tracking-[-0.03em]">
            Full-Stack
            <br />
            <span className="text-brand">Developer &amp;</span>
            <br />
            Tester <Sparkle size={56} className="inline align-middle text-brand" />
          </h1>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2.5 bg-brand px-[22px] py-3.5 font-semibold text-white no-underline hover:bg-brand-dark">
              Let&apos;s Talk <ArrowUpRight />
            </a>
            <a href="#projects" className="border-[1.5px] border-ink px-[22px] py-[13px] font-semibold text-ink no-underline">
              See projects
            </a>
          </div>
        </div>

        <div className="relative min-h-[480px] flex-[2_1_340px]">
          <div className="absolute -bottom-6 left-1/2 h-[380px] w-[300px] -translate-x-1/2 rotate-[5deg] rounded-[18px] bg-[#23272f]" />
          <img
            src="/haris.webp"
            alt="Haris Genjac"
            width={380}
            height={461}
            className="absolute bottom-0 left-1/2 h-auto w-[380px] max-w-full -translate-x-1/2"
          />
          <div className="absolute right-0 top-7 z-[2] flex h-[88px] w-[132px] -rotate-[14deg] items-center justify-center rounded-[50%] border-[1.5px] border-ink bg-white/70 text-center text-sm font-semibold leading-tight">
            BUILD IT.
            <br />
            BREAK IT.
            <br />
            SHIP IT.
          </div>
        </div>
      </section>

      {/* Hi, I'm */}
      <section id="about" className="relative flex flex-wrap items-end justify-between gap-8 overflow-hidden px-[clamp(20px,4vw,48px)] py-[clamp(32px,5vw,56px)]">
        <div className="grain-bottom hidden md:block" />
        <div className="relative min-w-0 flex-[1_1_560px]">
          <div className="text-[26px] font-medium text-slate">HI, I&apos;M</div>
          <div className="text-[clamp(40px,6vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">Haris Genjac</div>
          <p className="mb-0 mt-5 max-w-[760px] text-[22px] leading-normal">{about.lead}</p>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mb-0 mt-3.5 max-w-[760px] text-lg leading-[1.65] text-slate">
              {p}
            </p>
          ))}
          <div className="mt-6 text-[13px] font-semibold">Find me</div>
          <div className="mt-2 flex gap-2">
            <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={`${circle} bg-ink text-white`}>
              <GitHubIcon />
            </a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={`${circle} bg-brand text-white`}>
              <LinkedInIcon />
            </a>
            <a href={`mailto:${links.email}`} aria-label="Email" className={`${circle} border-[1.5px] border-ink bg-white`}>
              <GmailIcon />
            </a>
          </div>
        </div>
        <a
          href="#contact"
          className="relative hidden h-[132px] w-[132px] -rotate-[8deg] md:flex flex-col items-center justify-center rounded-full bg-brand text-center text-sm font-bold leading-tight text-white no-underline shadow-[0_0_0_6px_#fff,0_0_0_7.5px_#2453f0]"
        >
          OPEN TO
          <br />
          WORK ↗
        </a>
      </section>
    </div>
  )
}
