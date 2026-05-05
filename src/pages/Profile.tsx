import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Save, XCircle, Award, BookOpen, MapPin, Link as LinkIcon } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const STORAGE_KEY = "crowdcred-profile";

const defaultProfile = {
  displayName: "User_123",
  fullName: "Aarav Sharma",
  gender: "Female",
  location: "Paris, France",
  skills: ["DSA", "C++", "JavaScript"],
  workRole: "Student at University",
  accountType: "Free",
  bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris maximus nulla risus, vitae facilisis ex convallis eu. Donec massa neque, tincidunt a cursus ut, faucibus a tortor.",
  homepage: "github.com/aarav",
  email: "user_123@gmail.com",
};

type ProfileData = typeof defaultProfile;

const Profile = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<ProfileData>(() => {
    // Try to load user-specific profile from localStorage
    if (user?.id) {
      const saved = localStorage.getItem(`crowdcred_profile_${user.id}`);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // Fall back to default if parse fails
        }
      }
    }
    // Use default only if no user-specific profile found
    return {
      ...defaultProfile,
      fullName: user?.name ?? defaultProfile.fullName,
      displayName: user?.name?.split(" ")[0] || defaultProfile.displayName,
      email: user?.email ?? defaultProfile.email,
    };
  });
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
      return;
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    // Load user-specific profile whenever user changes
    if (user?.id) {
      const saved = localStorage.getItem(`crowdcred_profile_${user.id}`);
      if (saved) {
        try {
          const loadedProfile = JSON.parse(saved);
          setProfile(loadedProfile);
          setDraft(loadedProfile);
        } catch {
          // Keep current profile if parse fails
        }
      }
    }
  }, [user?.id]);

  useEffect(() => {
    // Save profile with user-specific key
    if (user?.id) {
      localStorage.setItem(`crowdcred_profile_${user.id}`, JSON.stringify(profile));
    }
  }, [profile, user?.id]);

  const startEditing = () => {
    setDraft(profile);
    setMessage("");
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraft(profile);
    setIsEditing(false);
    setMessage("");
  };

  const saveProfile = () => {
    setProfile(draft);
    setIsEditing(false);
    setMessage("Profile saved successfully.");
    setTimeout(() => setMessage(""), 3000);
  };

  const updateDraft = (field: keyof ProfileData, value: string) => {
    if (field === "skills") {
      setDraft({ ...draft, skills: value.split(",").map((skill) => skill.trim()).filter(Boolean) });
    } else {
      setDraft({ ...draft, [field]: value } as ProfileData);
    }
  };

  const skillString = draft.skills.join(", ");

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
              <Link to="/profile" className="block rounded-2xl px-4 py-3 text-sm font-medium text-foreground bg-primary/10">Profile</Link>
              <Link to="/events" className="block rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted">Hackathons</Link>
              <Link to="/courses" className="block rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted">Courses</Link>
              <Link to="/settings" className="block rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted">Settings</Link>
            </nav>
          </motion.aside>

          <section className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-3xl p-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-gradient-primary text-3xl font-bold text-primary-foreground">
                    {profile.displayName.charAt(0)}
                  </div>
                  <div className="max-w-2xl">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="fullName">Full name</Label>
                          <Input
                            id="fullName"
                            value={draft.fullName}
                            onChange={(e) => updateDraft("fullName", e.target.value)}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="displayName">Display name</Label>
                          <Input
                            id="displayName"
                            value={draft.displayName}
                            onChange={(e) => updateDraft("displayName", e.target.value)}
                            className="mt-2"
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{profile.displayName}</p>
                        <h1 className="font-display text-3xl font-bold">{profile.fullName}</h1>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{profile.bio}</p>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {isEditing ? (
                    <>
                      <Button variant="hero" size="sm" onClick={saveProfile}>
                        <Save className="w-4 h-4 mr-1" /> Save
                      </Button>
                      <Button variant="ghost" size="sm" onClick={cancelEditing}>
                        <XCircle className="w-4 h-4 mr-1" /> Cancel
                      </Button>
                    </>
                  ) : (
                    <Button variant="glass" size="sm" onClick={startEditing}>
                      <Edit className="w-4 h-4 mr-1" /> Edit
                    </Button>
                  )}
                </div>
              </div>
              {message && (
                <div className="mt-4 rounded-3xl bg-primary/10 px-4 py-3 text-sm text-primary">
                  {message}
                </div>
              )}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold mb-5">Profile Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-muted px-4 py-4">
                  <p className="text-sm text-muted-foreground">Display name</p>
                  {isEditing ? (
                    <Input value={draft.displayName} onChange={(e) => updateDraft("displayName", e.target.value)} className="mt-2" />
                  ) : (
                    <p className="mt-2 font-medium">{profile.displayName}</p>
                  )}
                </div>
                <div className="rounded-3xl bg-muted px-4 py-4">
                  <p className="text-sm text-muted-foreground">Gender</p>
                  {isEditing ? (
                    <Input value={draft.gender} onChange={(e) => updateDraft("gender", e.target.value)} className="mt-2" />
                  ) : (
                    <p className="mt-2 font-medium">{profile.gender}</p>
                  )}
                </div>
                <div className="rounded-3xl bg-muted px-4 py-4">
                  <p className="text-sm text-muted-foreground">Location</p>
                  {isEditing ? (
                    <Input value={draft.location} onChange={(e) => updateDraft("location", e.target.value)} className="mt-2" />
                  ) : (
                    <p className="mt-2 font-medium">{profile.location}</p>
                  )}
                </div>
                <div className="rounded-3xl bg-muted px-4 py-4">
                  <p className="text-sm text-muted-foreground">Skills</p>
                  {isEditing ? (
                    <Input value={skillString} onChange={(e) => updateDraft("skills", e.target.value)} className="mt-2" />
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {profile.skills.map((skill) => (
                        <span key={skill} className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-border">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="rounded-3xl bg-muted px-4 py-4">
                  <p className="text-sm text-muted-foreground">Work Role</p>
                  {isEditing ? (
                    <Input value={draft.workRole} onChange={(e) => updateDraft("workRole", e.target.value)} className="mt-2" />
                  ) : (
                    <p className="mt-2 font-medium">{profile.workRole}</p>
                  )}
                </div>
                <div className="rounded-3xl bg-muted px-4 py-4">
                  <p className="text-sm text-muted-foreground">Account Type</p>
                  {isEditing ? (
                    <Input value={draft.accountType} onChange={(e) => updateDraft("accountType", e.target.value)} className="mt-2" />
                  ) : (
                    <p className="mt-2 font-medium">{profile.accountType}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-3xl bg-muted px-4 py-4">
                <p className="text-sm text-muted-foreground">About</p>
                {isEditing ? (
                  <Textarea value={draft.bio} onChange={(e) => updateDraft("bio", e.target.value)} className="mt-2" />
                ) : (
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{profile.bio}</p>
                )}
              </div>

              <div className="mt-5 rounded-3xl bg-muted px-4 py-4">
                <p className="text-sm text-muted-foreground">Email</p>
                {isEditing ? (
                  <Input value={draft.email} onChange={(e) => updateDraft("email", e.target.value)} className="mt-2" />
                ) : (
                  <p className="mt-2 font-medium">{profile.email}</p>
                )}
                <div className="mt-4 text-sm text-muted-foreground">Homepage: {profile.homepage}</div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-4">
              <div className="glass-card rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl font-bold">Hackathons</h2>
                    <p className="text-sm text-muted-foreground">Past events and participation.</p>
                  </div>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">Coming soon</span>
                </div>
                <div className="mt-6 rounded-3xl bg-muted px-4 py-10 text-center text-sm text-muted-foreground">Hackathon history will appear here once available.</div>
              </div>

              <div className="glass-card rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl font-bold">Courses</h2>
                    <p className="text-sm text-muted-foreground">Your enrolled course progress.</p>
                  </div>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">Coming soon</span>
                </div>
                <div className="mt-6 rounded-3xl bg-muted px-4 py-10 text-center text-sm text-muted-foreground">Course activity will show here once it is added.</div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
