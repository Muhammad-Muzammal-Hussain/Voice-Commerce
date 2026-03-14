/**
 * Animation utilities for consistent animations across the app
 */

// Intersection Observer hook for scroll animations
export const observeElements = (elements, className = 'visible') => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(className)
        }
      })
    },
    { threshold: 0.1 }
  )

  elements.forEach((element) => {
    if (element) observer.observe(element)
  })

  return observer
}

// Animation variants for Framer Motion (if you decide to add it later)
export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

// Custom animation delays
export const getAnimationDelay = (index, baseDelay = 0.1) => {
  return `${index * baseDelay}s`
}