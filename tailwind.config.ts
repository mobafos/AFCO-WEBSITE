
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['var(--font-inter)', 'sans-serif'],
        headline: ['var(--font-merriweather)', 'serif'],
        code: ['monospace'],
        script: ['var(--font-dancing-script)', 'cursive'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
        // Custom colors from proposal for direct use if needed
        'lime-green': '#63BB3F',
        'teal-green': '#076A65',
        'dark-navy': '#071019',
        'soft-gray-blue': '#5D5F6D',
        'placeholder-bg': '#CCCCCC',
        'placeholder-text': '#7A7A7A',
        'medium-gray': '#5D5F6D',
        'dark-gray-nav': '#2E2E2E',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'scroll-x': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'attention-pulse': {
          '0%, 95%, 100%': {
            transform: 'scale(1)',
            filter: 'drop-shadow(0 0 2px hsl(var(--primary) / 0.5))',
          },
          '97.5%': {
            transform: 'scale(1.1)',
            filter: 'drop-shadow(0 0 6px hsl(var(--primary) / 0.9))',
          },
        },
        'spin-once': {
          from: {
            transform: 'rotate(0deg)',
          },
          to: {
            transform: 'rotate(360deg)',
          },
        },
        'drawer-item-slide-in': {
          '0%': {
            opacity: '0',
            transform: 'translateX(-20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        'logo-pop-in': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.5)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
        'timeline-growth': {
          'from': { transform: 'scaleY(0)' },
          'to': { transform: 'scaleY(1)' },
        },
        'dropdown-in': {
          '0%': { opacity: '0', transform: 'translateY(-10px) scale(0.98)' },
          '70%': { opacity: '1', transform: 'translateY(2px) scale(1.01)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'dropdown-out': {
            'from': { opacity: '1', transform: 'translateY(0) scale(1)' },
            'to': { opacity: '0', transform: 'translateY(-10px) scale(0.98)' },
        },
        'float-1': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(10deg)' },
        },
        'float-2': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(-8deg)' },
        },
        'float-3': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(25px) rotate(15deg)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'scroll-x': 'scroll-x 20s linear infinite',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
        'attention-pulse': 'attention-pulse 20s ease-in-out infinite',
        'spin-once': 'spin-once 0.6s ease-out',
        'drawer-item-slide-in': 'drawer-item-slide-in 0.5s ease-out forwards',
        'logo-pop-in': 'logo-pop-in 0.6s ease-out forwards',
        'timeline-growth': 'timeline-growth 2s ease-out forwards',
        'dropdown-in': 'dropdown-in 0.3s ease-out',
        'dropdown-out': 'dropdown-out 0.2s ease-in',
        'float-1': 'float-1 12s ease-in-out infinite',
        'float-2': 'float-2 15s ease-in-out infinite',
        'float-3': 'float-3 10s ease-in-out infinite',
      },
      letterSpacing: {
        '2px': '2px',
        '1px': '1px',
      }
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
