import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";
import { Menu, X, Sun, Moon, User } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { label: "Feed", path: "/feed" },
  { label: "Courses", path: "/courses" },
  { label: "Jobs", path: "/jobs" },
  { label: "Leaderboard", path: "/leaderboard" },
  { label: "Events", path: "/events" },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex items-center justify-center">
            <img
              src={theme === "dark" ? "public/logo-dark.png" : "public/logo-light.png"}
              alt="CrowdCred Logo"
              className="w-20 h-20 object-contain"
            />
          </div>
          <span className="font-display text-xl font-bold text-foreground group-hover:text-gradient-primary transition-colors">
            CrowdCred
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button
                variant="ghost"
                className={`text-sm font-medium ${
                  location.pathname === item.path
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="rounded-full p-1 transition-colors hover:bg-muted hover:text-foreground">
                <Avatar>
                  <AvatarFallback>
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-64 px-2 py-2"
            >
              <div className="space-y-2 rounded-2xl bg-muted px-3 py-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      <User className="w-5 h-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">
                      {isAuthenticated
                        ? user?.name ?? "My account"
                        : "Guest User"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isAuthenticated
                        ? "Manage your account and profile settings."
                        : "Not logged in"}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {isAuthenticated
                    ? "Access your profile, courses, hackathons and preferences from here."
                    : "Sign in to access your dashboard and settings."}
                </p>
              </div>
              <DropdownMenuSeparator />
              {isAuthenticated ? (
                <>
                  <Link to="/profile">
                    <DropdownMenuItem className="rounded-md">
                      View Profile
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="rounded-md">
                    <button type="button" onClick={logout}>
                      Logout
                    </button>
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <DropdownMenuItem className="rounded-md">
                      Log in
                    </DropdownMenuItem>
                  </Link>
                  <Link to="/signup">
                    <DropdownMenuItem className="rounded-md">
                      Sign Up
                    </DropdownMenuItem>
                  </Link>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {isAuthenticated ? (
            <Button variant="hero" size="sm" onClick={logout}>
              Logout
            </Button>
          ) : (
            <>
              <Link to="/login">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Log in
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="hero" size="sm">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
          <button
            className="text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass border-t border-border px-4 pb-4"
        >
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
            >
              <div className="py-3 text-sm font-medium text-muted-foreground hover:text-foreground">
                {item.label}
              </div>
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={logout}
                className="flex-1 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="flex-1">
                  <Button variant="glass" className="w-full" size="sm">
                    Log in
                  </Button>
                </Link>
                <Link to="/signup" className="flex-1">
                  <Button variant="hero" className="w-full" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
