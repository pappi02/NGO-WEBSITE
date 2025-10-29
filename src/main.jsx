import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import ErrorBoundary from './components/ErrorBoundary'
import 'uno.css'
import App from './App.jsx'

// Define your routes
const router = createBrowserRouter(
  [
    {
      path: "/*", // catch-all route for your app
      element: (
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      ),
    },
  ],
  {
    future: {
      v7_startTransition: true,  // ✅ Enables v7 startTransition
      v7_relativeSplatPath: true // ✅ Enables v7 splat path behavior
    },
  }
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)
