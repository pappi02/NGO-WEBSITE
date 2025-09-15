import { defineConfig, presetUno, presetIcons, presetTypography, presetWebFonts } from 'unocss'

export default defineConfig({
  darkMode: 'class',
  presets: [
    presetUno(),
    presetIcons(),
    presetTypography(),
    presetWebFonts({
      provider: 'google',
      fonts: {
        heading: {
          name: 'Poppins',
          weights: ['400', '500', '600', '700'],
          italic: false,
        },
        body: {
          name: 'Open Sans',
          weights: ['300', '400', '500', '600', '700'],
          italic: false,
        },
      },
      timeout: 10000, // Increase timeout to 10 seconds
      // Fallback to system fonts if web fonts fail
      customFetch: async (url) => {
        try {
          const response = await fetch(url, { 
            signal: AbortSignal.timeout(10000) 
          });
          if (!response.ok) throw new Error('Failed to fetch fonts');
          return response;
        } catch (error) {
          console.warn('Web fonts fetch failed, using system fonts:', error);
          // Return empty CSS to prevent errors
          return new Response('', { status: 200 });
        }
      }
    })
  ],
  theme: {
    colors: {
      primary: '#f4c430', // Warm yellow for hope
      secondary: '#2a9d8f', // Teal for trust
    },
    fontFamily: {
      heading: ['Poppins', 'system-ui', 'sans-serif'],
      body: ['Open Sans', 'system-ui', 'sans-serif'],
    }
  }
})
