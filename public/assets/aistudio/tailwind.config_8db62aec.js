/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08080A',
        graphite: '#101116',
        surface: '#14151B',
        line: '#24242C',
        hairlinesoft: '#1A1B21',
        ivory: '#F4F1EA',
        ash: '#98959F',
        ashdim: '#6E6B76',
        amber: '#E9B25E',
        gold: '#F8DCA6',
        amberdeep: '#C98F3C',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Iowan Old Style', 'Georgia', 'serif'],
      },
      letterSpacing: {
        display: '-0.045em',
        heading: '-0.036em',
        snugger: '-0.022em',
      },
      maxWidth: {
        shell: '1180px',
        prose: '62ch',
      },
      borderRadius: {
        xl2: '26px',
        xl3: '32px',
      },
      boxShadow: {
        glow: '0 0 26px -8px rgba(233,178,94,.55), inset 0 1px 0 rgba(248,220,166,.14), inset 0 0 24px -14px rgba(233,178,94,.85)',
        glowLg:
          '0 0 40px -6px rgba(233,178,94,.8), inset 0 1px 0 rgba(248,220,166,.22), inset 0 0 30px -12px rgba(233,178,94,1)',
        nav: '0 20px 50px -28px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.06)',
        card: '0 24px 48px -34px rgba(0,0,0,.95)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.16,1,.3,1)',
        gentle: 'cubic-bezier(.22,.61,.36,1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        pulseDot: {
          '0%': { boxShadow: '0 0 0 0 rgba(233,178,94,.55)' },
          '60%': { boxShadow: '0 0 0 7px rgba(233,178,94,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(233,178,94,0)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        pulseDot: 'pulseDot 2.6s cubic-bezier(.22,.61,.36,1) infinite',
      },
    },
  },
  plugins: [],
}
