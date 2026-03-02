export default defineOAuthSpotifyEventHandler({
  config: {
    scope: [
      "user-library-read",
      "playlist-modify-private",
      "playlist-modify-public",
    ],
    redirectURL: "http://localhost:3000/api/auth/callback",
  },
  async onSuccess(event, { user, tokens }) {
    await setUserSession(event, {
      user: {
        spotifyId: user.id,
        name: user.display_name,
        avatar: user.images?.[0]?.url,
        accessToken: tokens.access_token,
      },
    });

    // In a real app we sync this record to PostgreSQL via Prisma

    return sendRedirect(event, "/dashboard");
  },
  onError(event, error) {
    console.error("Spotify OAuth error:", error);
    return sendRedirect(event, "/");
  },
});
