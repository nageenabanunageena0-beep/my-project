import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { FestModeProvider } from "@/contexts/FestModeContext";
import Index from "./pages/Index.tsx";
import Register from "./pages/Register.tsx";
import PollPage from "./pages/PollPage.tsx";
import QrPass from "./pages/QrPass.tsx";
import Scanner from "./pages/Scanner.tsx";
import Admin from "./pages/Admin.tsx";
import Blueprint from "./pages/Blueprint.tsx";
import Complaints from "./pages/Complaints.tsx";
import Attendance from "./pages/Attendance.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

import { useFestMode } from "@/contexts/FestModeContext";

const RegisterRoute = () => {
  const { isLive } = useFestMode();
  return isLive ? <Navigate to="/" replace /> : <Register />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <FestModeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner position="top-right" richColors />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/blueprint" element={<Blueprint />} />
              <Route path="/register" element={<RegisterRoute />} />
              <Route path="/poll" element={<PollPage />} />
              <Route path="/qr-pass" element={<QrPass />} />
              <Route path="/scan" element={<Scanner />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/complaints" element={<Complaints />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </FestModeProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
