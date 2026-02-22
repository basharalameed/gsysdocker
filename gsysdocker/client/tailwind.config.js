/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#f0fdfa',
                    100: '#ccfbf1',
                    200: '#99f6e4',
                    300: '#5eead4',
                    400: '#2dd4bf',
                    500: '#14b8a6',
                    600: '#0d9488',
                    700: '#0f766e',
                    800: '#115e59',
                    900: '#134e4a',
                },
                accent: {
                    DEFAULT: '#14847C', // Specific teal from logo
                    hover: '#0f6b64',
                },
                sidebar: '#0f1716', // Darker teal-tinted background for sidebar
            },
            fontFamily: {
                sans: ['Noto Kufi Arabic', 'Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
