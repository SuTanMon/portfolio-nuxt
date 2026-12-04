// One list drives the navbar, the scroll spy and the page order
// Keep it in the same order as the sections in pages/index.vue
export const sections = [
  { id: 'home', label: 'Home', icon: 'lucide:house' },
  { id: 'about', label: 'About', icon: 'lucide:user' },
  { id: 'tech-stack', label: 'Tech Stack', icon: 'lucide:layers' },
  { id: 'projects', label: 'Projects', icon: 'lucide:folder' },
  { id: 'certifications', label: 'Certifications', icon: 'lucide:award' },
  { id: 'contact', label: 'Contact', icon: 'lucide:mail' },
]

export const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return navigateTo(`/#${id}`) // e.g. on the error page
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}
