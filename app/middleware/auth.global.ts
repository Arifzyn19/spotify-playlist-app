export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn } = useUserSession()
  
  // Public pages
  if (to.path === '/') return
  
  // Requires authentication
  if (!loggedIn.value) {
    return navigateTo('/')
  }
})
