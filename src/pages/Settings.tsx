import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/contexts/AuthContext";

const defaultSettings = {
  notifications: true,
  language: "English",
  cookies: true,
};

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const saved = localStorage.getItem("crowdcred-settings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("crowdcred-settings", JSON.stringify(settings));
  }, [settings]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="grid gap-6 xl:grid-cols-[260px_minmax(0,1fr)]">
          <motion.aside initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl p-6">
            <div className="mb-8">
              <h2 className="font-display text-lg font-bold mb-1">CrowdCred</h2>
              <p className="text-sm text-muted-foreground">Profile navigation</p>
            </div>
            <nav className="space-y-2">
              <Link to="/profile" className="block rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted">Profile</Link>
              <Link to="/events" className="block rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted">Hackathons</Link>
              <Link to="/courses" className="block rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted">Courses</Link>
              <Link to="/settings" className="block rounded-2xl px-4 py-3 text-sm font-medium text-foreground bg-primary/10">Settings</Link>
            </nav>
          </motion.aside>

          <section className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-3xl p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14">
                    <AvatarFallback>
                      <User className="w-6 h-6" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Hello...</p>
                    <p className="text-base font-semibold">{user?.name ?? "User_123"}</p>
                    <p className="text-xs text-muted-foreground">{user?.email ?? "user_123@gmail.com"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2">
                  {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  <span className="text-sm font-semibold">{theme === "dark" ? "Dark mode" : "Light mode"}</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card rounded-3xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-xl font-bold">Settings</h1>
                <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Manage preferences</span>
              </div>

              <div className="space-y-5">
                <div className="flex items-center justify-between rounded-3xl bg-muted px-4 py-4">
                  <div>
                    <p className="text-sm font-semibold">Notifications</p>
                    <p className="text-xs text-muted-foreground">Receive alerts for new activity and updates.</p>
                  </div>
                  <Switch checked={settings.notifications} onCheckedChange={(checked) => setSettings({ ...settings, notifications: checked })} />
                </div>

                <div className="flex flex-col gap-2 rounded-3xl bg-muted px-4 py-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Language</p>
                    <span className="text-xs text-muted-foreground">Select display language</span>
                  </div>
                  <Select value={settings.language} onValueChange={(value) => value && setSettings({ ...settings, language: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="فارسی">فارسی</SelectItem>
                        <SelectItem value="Español">Español</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between rounded-3xl bg-muted px-4 py-4">
                  <div>
                    <p className="text-sm font-semibold">Theme</p>
                    <p className="text-xs text-muted-foreground">Toggle application appearance.</p>
                  </div>
                  <Button variant="ghost" className="gap-2" onClick={toggleTheme}>
                    {theme === "dark" ? "Dark mode" : "Light mode"}
                  </Button>
                </div>

                <div className="flex items-center justify-between rounded-3xl bg-muted px-4 py-4">
                  <div>
                    <p className="text-sm font-semibold">Cookies preference</p>
                    <p className="text-xs text-muted-foreground">Allow cookies for a better experience.</p>
                  </div>
                  <Switch checked={settings.cookies} onCheckedChange={(checked) => setSettings({ ...settings, cookies: checked })} />
                </div>

                <div className="rounded-3xl bg-muted px-4 py-4">
                  <p className="text-sm font-semibold">Privacy Policy</p>
                  <a href="#" className="text-primary hover:underline">READ DOCUMENTS</a>
                </div>
              </div>

              <div className="mt-6 text-right">
                <Button variant="ghost" className="text-destructive">Help</Button>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Settings;
