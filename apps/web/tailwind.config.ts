import type { Config } from 'tailwindcss';

/**
 * Paleta base del sistema de diseño de Permacultur-ar.
 * Ref: docs/product/dimensions.md
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primario: '#1F5C3F',
        brote: '#7FB069',
        ocre: '#E9A13B',
        tierra: '#7A5230',
        agua: '#2A6F97',
        arena: '#F7F4EE',
        carbon: '#20241F',
        terracota: '#C75146'
      },
      borderRadius: {
        card: '14px',
        boton: '11px'
      }
    }
  },
  plugins: []
};

export default config;
