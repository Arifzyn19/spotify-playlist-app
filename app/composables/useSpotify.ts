export const useSpotify = () => {
  const fetchMe = async () => {
    return await $fetch('/api/spotify/me')
  }

  const fetchLikedSongs = async (offset = 0) => {
    return await $fetch('/api/spotify/liked', { query: { offset } })
  }
  
  const fetchPlaylists = async () => {
    return await $fetch('/api/spotify/playlists')
  }

  return {
    fetchMe,
    fetchLikedSongs,
    fetchPlaylists
  }
}
