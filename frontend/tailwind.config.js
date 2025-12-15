/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                teal: {
                    50: '#e6fffa',
                    100: '#b2f5ea',
                    400: '#38b2ac', // Primary
                    500: '#319795',
                    600: '#2c7a7b',
                },
                coral: {
                    100: '#fff5f5',
                    300: '#feb2b2',
                    400: '#fc8181', // Accent
                    500: '#f56565',
                },
                warm: {
                    50: '#fdfbf7', // Warm White BG
                    100: '#f7fafc',
                    200: '#edf2f7',
                    900: '#1a202c', // Text
                }
            },
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
                hindi: ['Noto Sans Devanagari', 'sans-serif'],
            },
            animation: {
                'breathe': 'breathe 8s ease-in-out infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                breathe: {
                    '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
                    '50%': { transform: 'scale(1.1)', opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}
