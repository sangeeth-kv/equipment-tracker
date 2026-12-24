import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient.ts";
import { Toaster } from "sonner";
import { BrowserRouter } from "react-router";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <App />
      <Toaster
          position="top-right"
          richColors
          closeButton
          duration={3000}
          toastOptions={{
              style: {
                  borderRadius: "12px",
                  padding: "16px",
                  fontSize: "14px",
              },
          }}
      />
    </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
