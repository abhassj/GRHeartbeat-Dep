// Tiny store: page elements that sit under the navbar (the course list's sticky filter bar)
// ask the navbar to stay shown instead of hiding on scroll down, while they are on screen.

const pins = new Set()
const listeners = new Set()

export function setNavPin(id, pinned) {
  const had = pins.has(id)
  if (pinned) pins.add(id)
  else pins.delete(id)
  if (had !== pinned) listeners.forEach((listener) => listener())
}

export const subscribeNavPins = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const isNavPinned = () => pins.size > 0
