import type { Config } from 'tailwindcss'

// Import the shared config
import baseConfig from '@msebhosoc/config-tailwind'

const config: Config = {
  // Inherit all the settings from the base config
  presets: [baseConfig],
  
  // Add paths specific to *this* app
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    
    // Also scan the shared UI package
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
}
export default config
