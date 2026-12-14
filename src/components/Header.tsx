import { links, nav } from '../content'
import { ArrowUpRight, BasketballLogo } from './icons'

type Props = { active: string; onPick: (id: string) => void }

export function Header({ active, onPick }: Props) {
  return (
    <header className="sticky top-0 z-10 bg-white">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-[18px]">
        <div className="flex flex-none items-center md:flex-1">
          <a href="#top" aria-label="Back to top" className="text-ink">
            <BasketballLogo />
          </a>
        </div>

        <nav aria-label="Sections" className="order-3 flex w-full flex-wrap items-center justify-center gap-0.5 text-[15px] font-medium md:order-none md:w-auto md:text-base">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => onPick(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={
                  'inline-block rounded-[50%] border-[1.5px] px-3 py-1.5 no-underline transition md:px-4 md:py-2 ' +
                  (isActive ? '-rotate-[4deg] border-brand text-brand' : 'border-transparent text-ink hover:text-brand')
                }
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex flex-none justify-end md:flex-1">
          <a
            href={links.cv}
            download
            className="inline-flex items-center gap-2 border-[1.5px] border-ink px-4 py-2.5 text-[15px] font-semibold text-ink no-underline hover:bg-ink hover:text-white"
          >
            Download CV <ArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  )
}
