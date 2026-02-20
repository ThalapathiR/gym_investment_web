import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import OffersPage from "./pages/OffersPage";
import TrainerPage from "./pages/TrainerPage";
import PackagesPage from "./pages/PackagesPage";
import EnquiryPage from "./pages/EnquiryPage";
import BookClassPage from "./pages/BookClassPage";
import PTContractPage from "./pages/PTContractPage";
import PARQPage from "./pages/PARQPage";
import TrialWaiverPage from "./pages/TrialWaiverPage";



const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/trainers" element={<TrainerPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/enquiry" element={<EnquiryPage />} />
            <Route path="/book-class" element={<BookClassPage />} />
            <Route path="/pt-contract" element={<PTContractPage />} />
            <Route path="/parq" element={<PARQPage />} />
            <Route path="/trial-waiver" element={<TrialWaiverPage />} />
            {/* Admin Routes */}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
