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
})
