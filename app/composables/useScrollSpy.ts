// The section that is currently in the middle of the screen.
// Shared by the navbar (highlight) and the 3D camera (which view to show).
export const useActiveSection = () => useState<string>('activeSection', () => 'home')

export function useScrollSpy(ids: string[]) {
  const active = useActiveSection()
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) active.value = e.target.id
      },
      // a thin band just above the screen's middle: a section becomes active when it crosses it
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer!.observe(el)
    })
  })

  onUnmounted(() => observer?.disconnect())
}
