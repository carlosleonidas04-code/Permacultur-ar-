import type { Config } from 'tailwindcss';

/**
 * Sistema de diseño de Permacultur-ar.
 * Ref: docs/product/dimensions.md + sistema de diseño v1 (paleta base,
 * semántica por dimensión, radios y tipografía).
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta base
        primario: '#1F5C3F',
        brote: '#7FB069',
        ocre: '#E9A13B',
        tierra: '#7A5230',
        agua: '#2A6F97',
        arena: '#F7F4EE',
        carbon: '#20241F',
        terracota: '#C75146',
        // Semántica por dimensión
        dim_agua: '#2A6F97',
        dim_suelo: '#7A5230',
        dim_biodiversidad: '#3E7C4F',
        dim_energia: '#E9A13B',
        dim_habitat: '#8C6A4F',
        dim_residuos: '#6C8E4E',
        dim_economia: '#B07D2B',
        dim_comunidad: '#4C6FA5',
        dim_salud: '#9C5C8A'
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
