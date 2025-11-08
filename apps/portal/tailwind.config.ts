import type { Config } from 'tailwindcss';
// Import the shared config using the correct relative path
import baseConfig from '../../packages/config/tailwind/tailwind.config';

const config: Config = {
  // Use the shared config as a preset
  presets: [baseConfig],

  // Define the 'content' paths FOR THIS APP
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}', // Include pages if you have them

    // Add the path to your shared 'ui' package
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
};

export default config;