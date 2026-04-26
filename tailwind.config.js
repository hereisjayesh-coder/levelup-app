/** @type {import('tailwindcss').Config} */
export default {
   content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
   ],
   theme: {
      extend: {
         colors: {
            // Vibrant minimalistic dark theme
            background: '#0B0F19',        // Deep space black
            surface: '#12182B',            // Card background
            surface2: '#1A2235',           // Elevated surfaces
            surfaceHover: '#202940',       // Hover state

            // Vibrant accent colors
            purple: '#A78BFA',             // Soft purple
            blue: '#60A5FA',               // Bright blue
            cyan: '#22D3EE',               // Vibrant cyan
            green: '#34D399',              // Fresh green
            yellow: '#FBBF24',             // Warm yellow
            orange: '#FB923C',             // Bright orange
            pink: '#F472B6',               // Soft pink
            red: '#F87171',                // Coral red

            // UI colors
            primary: '#60A5FA',            // Bright blue
            accent: '#A78BFA',             // Soft purple
            success: '#34D399',            // Green
            warning: '#FBBF24',            // Yellow
            danger: '#F87171',             // Red

            // Text
            textPrimary: '#F1F5F9',        // Almost white
            textSecondary: '#94A3B8',      // Slate gray
            textTertiary: '#64748B',       // Darker slate

            // Borders & dividers
            border: '#1E293B',             // Subtle border
            borderLight: '#334155',        // Lighter border
         },
         fontFamily: {
            sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
         },
         borderRadius: {
            'card': '16px',
            'button': '12px',
         },
         boxShadow: {
            'card': '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
            'elevated': '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.4)',
            'glow': '0 0 20px rgba(96, 165, 250, 0.3)',
            'glow-purple': '0 0 20px rgba(167, 139, 250, 0.3)',
            'glow-green': '0 0 20px rgba(52, 211, 153, 0.3)',
         },
         backgroundImage: {
            'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            'gradient-primary': 'linear-gradient(135deg, #60A5FA 0%, #A78BFA 100%)',
            'gradient-success': 'linear-gradient(135deg, #34D399 0%, #22D3EE 100%)',
            'gradient-warning': 'linear-gradient(135deg, #FBBF24 0%, #FB923C 100%)',
         },
      },
   },
   plugins: [],
}
