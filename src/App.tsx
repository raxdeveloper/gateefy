import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CompanyProvider } from "@/contexts/CompanyContext";
import { VisitorProvider } from "@/contexts/VisitorContext";
import { AppLayout } from "@/components/AppLayout";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import Visitors from "./pages/Visitors";
import PreApprove from "./pages/PreApprove";
import Kiosk from "./pages/Kiosk";
import EmployeePanel from "./pages/EmployeePanel";
import StaffPage from "./pages/StaffPage";
import GuardsPage from "./pages/GuardsPage";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/SettingsPage";
import BadgeDesigner from "./pages/BadgeDesigner";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CompanyProvider>
        <VisitorProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/kiosk" element={<Kiosk />} />
              <Route path="*" element={
                <AppLayout>
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/visitors" element={<Visitors />} />
                    <Route path="/pre-approve" element={<PreApprove />} />
                    <Route path="/employee" element={<EmployeePanel />} />
                    <Route path="/staff" element={<StaffPage />} />
                    <Route path="/guards" element={<GuardsPage />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/badge-designer" element={<BadgeDesigner />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </AppLayout>
              } />
            </Routes>
          </BrowserRouter>
        </VisitorProvider>
      </CompanyProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
