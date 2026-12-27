export type ProjectOrigin = 'home' | 'projects'
export type DocsOrigin = 'home' | 'project'

export function useProjectOrigin() {
  return useState<ProjectOrigin>('showcase-project-origin', () => 'home')
}

export function useDocsOrigin() {
  return useState<DocsOrigin>('showcase-docs-origin', () => 'project')
}
