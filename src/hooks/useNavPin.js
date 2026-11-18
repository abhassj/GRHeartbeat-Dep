import { useEffect, useId, useSyncExternalStore } from 'react'
import { useInView } from 'motion/react'
import { isNavPinned, setNavPin, subscribeNavPins } from '@/lib/nav-pin'

/** Keep the navbar shown (no hide-on-scroll) while this element is on screen. */
export function usePinsNav(ref) {
  const id = useId()
  const inView = useInView(ref, { amount: 0 })
  useEffect(() => {
    setNavPin(id, inView)
    return () => setNavPin(id, false)
  }, [id, inView])
}

export const useNavPinned = () => useSyncExternalStore(subscribeNavPins, isNavPinned, () => false)
