import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["react-vertical-timeline-component"], // ✅ Include the timeline component
    // ❌ DON'T exclude react/react-dom
  },
  
  },
)
