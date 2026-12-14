import type { ReactNode } from 'react'
import { education, experience, featuredProject, focus, links, skills, strengths, testProjects } from '../content'
import { ArrowUpRight, CheckIcon, Chevron, CodeIcon, CubeIcon, LinkedInIcon, Sparkle, StarOutline } from './icons'

const grid = 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]'
const h2 = 'm-0 text-[clamp(34px,5vw,48px)] font-medium leading-[1.1] tracking-[-0.02em]'
const pad = 'p-[clamp(22px,3vw,32px)]'
const pill = 'rounded-full border-[1.5px] border-ink px-[18px] py-2.5 text-[15px] font-semibold text-ink no-underline hover:bg-ink hover:text-white'
const chip = 'bg-brand-tint px-2.5 py-1 text-[13px] font-semibold'

function SectionHead({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h2 className={h2}>{title}</h2>
      {children}
    </div>
  )
}

/* What I bring */
export function Strengths() {
  const styles = {
    blue: { card: 'bg-brand text-white', icon: 'text-white' },
    soft: { card: 'bg-brand-soft text-ink', icon: 'text-brand' },
    mist: { card: 'bg-mist text-ink', icon: 'text-brand' },
  } as const
  const icons = { code: CodeIcon, check: CheckIcon, spark: StarOutline } as const
  return (
    <section id="bring" className="mt-24">
      <SectionHead title={<>What I bring<br />to a team.</>} />
      <div className={`${grid} mt-8 gap-5`}>
        {strengths.map((s) => {
          const Icon = icons[s.icon]
          return (
            <div key={s.title} className={`min-h-[250px] rounded-[14px] p-7 ${styles[s.variant].card}`}>
              <Icon className={styles[s.variant].icon} />
              <div className="mt-[18px] text-2xl font-bold leading-tight">{s.title}</div>
              <div className="mt-3.5 text-base leading-[1.9]">
                {s.items.map((i) => (
                  <div key={i}>✓ {i}</div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* Projects */
export function Projects() {
  const p = featuredProject
  return (
    <section id="projects" className="mt-24">
      <SectionHead title={<>Explore my<br />projects.</>} />
      <div className="mt-8 border-[1.5px] border-ink">
        <article className="flex flex-wrap items-center gap-8 border-b-[1.5px] border-ink p-[clamp(22px,3vw,32px)]">
          <div className="flex min-w-0 flex-[1_1_340px] flex-col self-stretch">
            {/* Text stays vertically centered; chips + buttons sit at the bottom of the card, like the cards below. */}
            <div className="flex flex-1 flex-col justify-center">
              <div className="text-[13px] font-semibold text-muted">{p.kicker}</div>
              <h3 className="mb-0 mt-2 text-[clamp(28px,3.6vw,36px)] font-bold leading-[1.1]">{p.title}</h3>
              <p className="mb-0 mt-3.5 text-[17px] leading-relaxed text-slate">{p.description}</p>
            </div>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {p.tags.map((tag) => (
                <span key={tag} className={chip}>{tag}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-2.5">
              <a href={p.demo} target="_blank" rel="noreferrer" className={pill}>Live demo ↗</a>
              <a href={p.code} target="_blank" rel="noreferrer" className={pill}>Code ↗</a>
            </div>
          </div>
          <a href={p.demo} target="_blank" rel="noreferrer" className="block min-w-0 flex-[1_1_460px] overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-white">
            <div className="flex items-center gap-1.5 border-b-[1.5px] border-ink bg-mist px-3 py-2">
              <span className="h-[9px] w-[9px] rounded-full bg-ink" />
              <span className="h-[9px] w-[9px] rounded-full border-[1.5px] border-ink" />
              <span className="ml-2 text-xs text-slate">josvrijedi.onrender.com</span>
            </div>
            <img src={p.image} alt={p.imageAlt} className="block aspect-[1568/744] w-full object-cover" />
          </a>
        </article>
        <div className={`${grid} gap-[1.5px] bg-ink`}>
          {testProjects.map((t) => (
            <article key={t.title} className={`flex flex-col gap-2.5 bg-white ${pad}`}>
              <div className="text-[13px] font-semibold text-muted">{t.kicker}</div>
              <h3 className="m-0 text-[30px] font-bold leading-[1.1]">{t.title}</h3>
              <p className="m-0 flex-1 text-base leading-relaxed text-slate">{t.description}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {t.tags.map((tag) => (
                  <span key={tag} className={chip}>{tag}</span>
                ))}
              </div>
              <a href={t.code} target="_blank" rel="noreferrer" className={`mt-1.5 self-start ${pill}`}>GitHub ↗</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Experience */
export function Experience() {
  return (
    <section id="experience" className="mt-24">
      <h2 className={h2}>Experience.</h2>
      <div className="mt-8 border-t-[1.5px] border-ink">
        {experience.map((e) => (
          <div key={e.role} className="flex flex-wrap gap-x-8 gap-y-2 border-b-[1.5px] border-ink py-7">
            <div className="flex-[0_0_200px] text-base text-muted">{e.period}</div>
            <div className="min-w-0 flex-[1_1_520px]">
              <h3 className="m-0 text-[26px] font-bold">
                {e.role}
                {e.org && (
                  <>
                    {' · '}
                    {e.orgUrl ? (
                      <a href={e.orgUrl} target="_blank" rel="noreferrer" className="text-brand no-underline hover:underline">{e.org}</a>
                    ) : (
                      <span className="text-brand">{e.org}</span>
                    )}
                  </>
                )}
              </h3>
              <p className="mb-0 mt-2 text-[17px] leading-relaxed text-slate">{e.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* Education + Skills */
export function EducationSkills() {
  return (
    <section id="skills" className={`${grid} mt-24 gap-5`}>
      <div className={`border-[1.5px] border-ink ${pad}`}>
        <h2 className="m-0 text-[clamp(26px,3.2vw,32px)] font-semibold">Education.</h2>
        <div className="mt-4 flex flex-col gap-3 text-[17px] leading-normal">
          {education.map((e) => (
            <div key={e.title}>
              <b>{e.title}</b>
              <div className="text-muted">
                {e.meta}
                {e.credential && (
                  <>
                    {' · '}
                    <a href={e.credential} target="_blank" rel="noreferrer" className="text-brand underline">credential ↗</a>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={`border-[1.5px] border-ink ${pad}`}>
        <h2 className="m-0 text-[clamp(26px,3.2vw,32px)] font-semibold">Skills.</h2>
        <div className="mt-4 flex flex-col gap-3 text-base leading-normal">
          {skills.map((s) => (
            <div key={s.group}>
              <b>{s.group}</b>
              <div className="text-slate">{s.items}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Tech I'm focused on */
function FocusCard({ data, dark }: { data: typeof focus.blockchain; dark?: boolean }) {
  const label = `mt-1 text-[13px] font-bold tracking-[0.1em] ${dark ? 'text-[#cdd8ff]' : 'text-muted'}`
  return (
    // Subgrid: both cards share 3 rows (content, "INTERESTED IN", tags), so the label lines up
    // even when one card's tags wrap onto more lines.
    <article className={`row-span-3 grid grid-rows-subgrid gap-y-[18px] border-[1.5px] p-[clamp(24px,3vw,36px)] ${dark ? 'border-brand bg-brand text-white' : 'border-ink'}`}>
      <div className="flex flex-col gap-[18px]">
        <div className="flex items-center justify-between gap-3">
          <div className={`text-[13px] font-bold tracking-[0.1em] ${dark ? 'text-[#cdd8ff]' : 'text-muted'}`}>{data.kicker}</div>
          {dark ? <Sparkle size={36} className="text-white" /> : <CubeIcon className="text-brand" />}
        </div>
        <h3 className="m-0 text-[clamp(26px,3.2vw,32px)] font-bold leading-[1.15]">{data.title}</h3>
        <p className={`m-0 text-[17px] leading-[1.65] ${dark ? 'text-[#e3e9ff]' : 'text-slate'}`}>{data.text}</p>
        <div className={label}>{data.listTitle}</div>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-base leading-normal">
          {data.list.map((item) => (
            <li key={item} className="flex gap-2.5">
              <Chevron className={`mt-1 flex-none ${dark ? 'text-white' : 'text-brand'}`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={label}>INTERESTED IN</div>
      <div className="flex flex-wrap content-start gap-2">
        {data.tags.map((tag) => (
          <span key={tag} className={`border-[1.5px] px-3 py-1.5 text-sm font-semibold ${dark ? 'border-white' : 'border-ink'}`}>{tag}</span>
        ))}
      </div>
    </article>
  )
}

export function Focus() {
  return (
    <section id="focus" className="mt-24">
      <SectionHead title={<>Tech I&apos;m<br /><span className="text-brand">focused on.</span></>}>
        <p className="m-0 max-w-[460px] text-[17px] leading-relaxed text-slate">{focus.intro}</p>
      </SectionHead>
      <div className={`${grid} mt-8 gap-5`}>
        <FocusCard data={focus.blockchain} />
        <FocusCard data={focus.ai} dark />
      </div>
    </section>
  )
}

/* Contact */
export function Contact() {
  return (
    <section id="contact" className="relative mt-24 flex flex-wrap items-center justify-between gap-6 overflow-hidden bg-brand px-[clamp(20px,4vw,48px)] py-[clamp(40px,5vw,64px)] text-white">
      <h2 className="m-0 text-[clamp(40px,6vw,64px)] font-medium leading-none tracking-[-0.02em]">
        Let&apos;s build
        <br />
        something ✦
      </h2>
      <div className="flex flex-col items-start gap-3">
        <a href={`mailto:${links.email}`} className="bg-white px-[22px] py-3.5 text-[17px] font-bold text-brand no-underline">{links.email}</a>
        <div className="flex items-stretch gap-3">
          <a href={links.cv} download className="inline-flex items-center gap-2 border-[1.5px] border-white px-[22px] py-3 font-semibold text-white no-underline">
            Download CV <ArrowUpRight />
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-flex w-[50px] flex-none items-center justify-center border-[1.5px] border-white text-white no-underline">
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </section>
  )
}
