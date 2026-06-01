import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAF5FF',
        surface: '#FFFFFF',
        primary: '#C084FC',
        accent: '#F9A8D4',
        text: '#1F2937',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444'
      },
      boxShadow: {
        glass: '0 25px 80px rgba(15, 23, 42, 0.08)'
      },
      borderRadius: {
        xl: '24px'
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #C084FC 0%, #EC4899 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #A855F7 0%, #F472B6 100%)'
      }
    }
  },
  plugins: []
};

export default config;
