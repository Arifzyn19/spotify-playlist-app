import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
    content: [
        './app/**/*.{vue,js,ts}',
    ],
    theme: {
        extend: {
            colors: {
                background: {
                    main: '#121212',
                    sidebar: '#000000',
                    card: '#181818',
                    hover: '#282828'
                },
                accent: {
                    primary: '#1DB954'
                },
                text: {
                    primary: '#FFFFFF',
                    secondary: '#B3B3B3'
                }
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
            },
            borderRadius: {
                'xl': '12px',
            }
        }
    }
}
