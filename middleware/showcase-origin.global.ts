export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.server) return

  if (to.path.startsWith('/projects/')) {
    const projectOrigin = useProjectOrigin()
    if (from.path === '/projects') {
      projectOrigin.value = 'projects'
    } else if (from.path === '/') {
      projectOrigin.value = 'home'
    }
  }

  if (to.path.startsWith('/docs/')) {
    const docsOrigin = useDocsOrigin()
    if (from.path === '/') {
      docsOrigin.value = 'home'
    } else if (from.path.startsWith('/projects/')) {
      docsOrigin.value = 'project'
    }
  }
})
