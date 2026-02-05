import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'


// https://vite.dev/config/w
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
