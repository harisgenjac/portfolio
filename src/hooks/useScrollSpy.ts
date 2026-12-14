import { useEffect, useState } from 'react'

/** Returns the id of the section currently in view, and whether the page is near its end. */
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])
  const [nearEnd, setNearEnd] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4
      // a section counts as active once its top passes just below the sticky header
      const offset = (document.querySelector('header')?.getBoundingClientRect().height ?? 80) + 40
      let current = ids[0]
      if (atBottom) {
        current = ids[ids.length - 1]
      } else {
        for (const id of ids) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= offset) current = id
        }
      }
      setActive(current)
      setNearEnd(window.innerHeight + window.scrollY >= doc.scrollHeight - 700)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return { active, setActive, nearEnd }
}
