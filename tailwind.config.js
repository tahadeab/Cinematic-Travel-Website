/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                'cinema-black': '#0a0a0a',
            },
            letterSpacing: {
                'tightest': '-0.05em',
                'widest-xl': '0.25em',
            }
        },
    },
    plugins: [],
}
