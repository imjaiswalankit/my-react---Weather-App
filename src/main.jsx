import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material'
import './index.css'
import App from './App.jsx'

const theme = createTheme({
  palette: {
    mode: window.matchMedia('(prefers-color-scheme: dark)').matches 
      ? 'dark' 
      : 'light',
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />   {/* ← Syncs MUI with your CSS */}
      <App />
    </ThemeProvider>
  </StrictMode>,
)