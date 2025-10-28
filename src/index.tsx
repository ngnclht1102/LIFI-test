import { Buffer } from 'buffer'
import { createRoot } from 'react-dom/client'
import 'tailwindcss/tailwind.css'
import App from 'components/App'

// Polyfill Buffer for browser environment (fallback)
if (typeof window !== 'undefined' && !window.Buffer) {
  window.Buffer = Buffer
}

const container = document.getElementById('root') as HTMLDivElement
const root = createRoot(container)

root.render(<App />)
