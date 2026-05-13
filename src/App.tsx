import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import { useState, useCallback } from "react";
import SplashScreen from "@/components/SplashScreen";
import Index from "./pages/Index";
import Feed from "./pages/Feed";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import ProfileCompletion from "./pages/ProfileCompletion";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RequireAuth from "./components/RequireAuth";
import { AuthProvider } from "./contexts/AuthContext";
import { Clock } from "lucide-react";

const queryClient = new QueryClient();

const ComingSoon = ({ page }: { page: string }) => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-16 flex flex-col items-center justify-center min-h-[80vh] text-center">
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
        <Clock className="w-10 h-10 text-muted-foreground" />
      </div>
      <h1 className="font-display text-4xl font-bold mb-3">{page}</h1>
      <p className="text-muted-foreground text-lg mb-2">Coming Soon</p>
      <p className="text-muted-foreground text-sm max-w-md">
        We're working hard to bring you {page.toLowerCase()}. Stay tuned for updates!
      </p>
    </main>
    <Footer />
  </div>
);

const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  return (
    <AuthProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/feed" element={<Feed />} />
                <Route path="/courses" element={<ComingSoon page="Courses" />} />
                <Route path="/jobs" element={<ComingSoon page="Jobs" />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/events" element={<ComingSoon page="Events" />} />
                <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />              <Route path="/profile-setup" element={<RequireAuth><ProfileCompletion /></RequireAuth>} />                <Route path="/settings" element={<RequireAuth><Settings /></RequireAuth>} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
