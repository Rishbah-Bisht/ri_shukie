/* ─── shared animation variants ─── */

export const EASE = [0.22, 1, 0.36, 1]

/* nav elements — fade in from top */
export const fadeDown = {
  initial: { opacity: 0, y: -20 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: EASE },
  }),
}

/* content elements — fade in from bottom */
export const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: EASE },
  }),
}

/* heading clip reveal — word slides up */
export const slideUp = (wordIndex) => ({
  initial: { y: '110%' },
  animate: {
    y: 0,
    transition: { delay: 0.4 + wordIndex * 0.14, duration: 0.7, ease: EASE },
  },
})

/* scroll-triggered: fade from left */
export const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: EASE },
}

/* scroll-triggered: fade from right */
export const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: EASE },
}

/* scroll-triggered: fade up (for sections) */
export const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { delay, duration: 0.7, ease: EASE },
})

/* scroll-triggered: scale in */
export const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: '-60px' },
  transition: { delay, duration: 0.6, ease: EASE },
})

/* stagger container for children */
export const staggerContainer = (staggerDelay = 0.1) => ({
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: staggerDelay,
    },
  },
  viewport: { once: true, margin: '-80px' },
})

/* child item for stagger */
export const staggerItem = {
  initial: { opacity: 0, y: 32 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
}
