import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#080b10', panel:'#10151d', electric:'#2f8cff' }, fontFamily: { sans:['Arial','Helvetica','sans-serif'] } } }, plugins: [] };
export default config;
