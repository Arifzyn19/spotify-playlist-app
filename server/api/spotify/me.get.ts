export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  
  if (!session.user?.accessToken) {
    throw createError({ statusCode: 401, message: 'Missing Spotify Access Token' })
  }

  try {
    const data = await $fetch('https://api.spotify.com/v1/me', {
      headers: {
        Authorization: `Bearer ${session.user.accessToken}`
      }
    })
    return data
  } catch (error) {
    throw createError({ statusCode: 500, message: 'Failed to fetch Spotify me user data' })
  }
})
