import { defineConfig, presetUno, presetIcons, presetTypography } from 'unocss'

export default defineConfig({
  darkMode: 'class',
  presets: [
    presetUno(),
    presetIcons(),
    presetTypography(),
    // 👇 Removed presetWebFonts()
  ],
  theme: {
    colors: {
      primary: '#FF6B35', // Bright orange to match poster
      secondary: '#1E88E5', // Bright blue to match poster
      accent: '#4CAF50', // Green for success/positive actions
      warning: '#FF9800', // Orange for warnings
      error: '#F44336', // Red for errors
    },
    fontFamily: {
      heading: ['Poppins', 'system-ui', 'sans-serif'],
      body: ['Open Sans', 'system-ui', 'sans-serif'],
    }
  }
})
