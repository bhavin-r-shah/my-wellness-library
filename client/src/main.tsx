import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom' 
import App from './App.tsx'
import AilmentsHome from './AilmentsHome.tsx'
import Ailment from './Ailment.tsx'

        // <Routes>
        //   <Route path="/" element={<Navigate to="/ailments/toothache" replace />} />
        //   <Route path="/ailments/:slug" element={<AilmentPage />} />
        //   <Route path="*" element={<Navigate to="/ailments/toothache" replace />} />
        // </Routes>

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        // Redirects "/" automatically to "/ailments"
        index: true,
        element: <Navigate to="/ailments" replace />,
      },
      {
        path: "/ailments",
        element: < AilmentsHome />,
      },
      {
        path: "/ailments/:slug",
        element: <Ailment />,
      },
      {
        path: "/yoga",
        // element: <Yoga />,
      }
    ],
  },
]);

const theme = createTheme({
  palette: {
    primary: { main: '#365744' },
    background: { default: '#f7f6ef', paper: '#fffefa' },
    text: { primary: '#202d24', secondary: '#536052' },
    divider: '#dce0d4',
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    h1: { fontFamily: 'Georgia, serif', fontSize: 'clamp(2.8rem, 7vw, 4.8rem)', letterSpacing: '-0.045em' },
    h2: { fontFamily: 'Georgia, serif', fontSize: '2rem', letterSpacing: '-0.025em' },
    h3: { fontFamily: 'Georgia, serif', fontSize: '1.55rem' },
    body1: { lineHeight: 1.65 },
    button: { textTransform: 'none', fontWeight: 650 },
    overline: { letterSpacing: '0.12em', fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
})

createRoot(document.getElementById('root')!).render(
  // StrictMode is a dev only react wrapper that helps react catch potential problems in the app. It does not affect production builds.
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)
