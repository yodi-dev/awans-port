export type ProjectOrigin = 'home' | 'projects'

export function useProjectOrigin() {
  return useState<ProjectOrigin>('showcase-project-origin', () => 'home')
}
