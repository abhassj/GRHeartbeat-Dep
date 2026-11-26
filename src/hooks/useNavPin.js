import { useEffect, useId, useSyncExternalStore } from 'react'
import { useInView } from 'motion/react'
import { isNavPinned, setNavPin, subscribeNavPins } from '@/lib/nav-pin'

/**
 * Keep the navbar shown (no hide-on-scroll) while this element is on screen and `active`
 * (e.g. false while a sticky bar is faded out).
 */
export function usePinsNav(ref, active = true) {
  const id = useId()
  const inView = useInView(ref, { amount: 0 })
  const pinned = inView && active
  useEffect(() => {
    setNavPin(id, pinned)
    return () => setNavPin(id, false)
  }, [id, pinned])
}

export const useNavPinned = () => useSyncExternalStore(subscribeNavPins, isNavPinned, () => false)
