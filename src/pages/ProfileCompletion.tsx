import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate } from "react-router-dom";
import { Zap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const ProfileCompletion = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    displayName: user?.name?.split(" ")[0] || "",
    fullName: user?.name || "",
    gender: "",
    location: "",
    skills: "",
    workRole: "",
    accountType: "Free",
    bio: "",
    homepage: "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
      return;
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Save profile with user ID in key for data persistence
    const profileData = {
      ...profile,
      skills: profile.skills.split(",").map((s) => s.trim()).filter(Boolean),
      userId: user?.id,
      savedAt: new Date().toISOString(),
    };

    localStorage.setItem(`crowdcred_profile_${user?.id}`, JSON.stringify(profileData));
    // Set user-specific completion flag that persists across logins
    localStorage.setItem(`crowdcred_user_${user?.id}_profile_completed`, "true");
    
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden noise-bg pt-20 pb-20">
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-[80px]" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl glass-card rounded-2xl p-8 relative z-10">
        <Link to="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold">CrowdCred</span>
        </Link>

        <h1 className="font-display text-2xl font-bold text-center mb-2">Complete Your Profile</h1>
        <p className="text-center text-muted-foreground text-sm mb-6">
          Tell us about yourself so others can learn more about you
        </p>

        <form className="space-y-6" onSubmit={handleComplete}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                name="displayName"
                value={profile.displayName}
                onChange={handleChange}
                placeholder="Your username"
                className="bg-muted border-border"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                className="bg-muted border-border"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                name="gender"
                value={profile.gender}
                onChange={handleChange}
                className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                value={profile.location}
                onChange={handleChange}
                placeholder="City, Country"
                className="bg-muted border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Skills (comma-separated)</Label>
            <Input
              id="skills"
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              placeholder="React, TypeScript, Node.js"
              className="bg-muted border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="workRole">Work Role / Title</Label>
            <Input
              id="workRole"
              name="workRole"
              value={profile.workRole}
              onChange={handleChange}
              placeholder="e.g., Full Stack Developer, Student"
              className="bg-muted border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">About You</Label>
            <Textarea
              id="bio"
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself in a few words..."
              className="bg-muted border-border min-h-24"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="homepage">Homepage / Portfolio</Label>
            <Input
              id="homepage"
              name="homepage"
              value={profile.homepage}
              onChange={handleChange}
              placeholder="github.com/yourprofile"
              className="bg-muted border-border"
            />
          </div>

          <Button variant="hero" className="w-full" size="lg" disabled={loading}>
            {loading ? "Saving..." : "Complete Profile"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          You can update these details anytime from your profile settings.
        </p>
      </motion.div>
    </div>
  );
};

export default ProfileCompletion;
