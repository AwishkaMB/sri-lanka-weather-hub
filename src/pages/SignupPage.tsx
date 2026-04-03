import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Cloud, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuth, UserTier } from "@/hooks/useAuth";
import { toast } from "sonner";

const SignupPage = () => {
  const [searchParams] = useSearchParams();
  const tierParam = searchParams.get("tier") as UserTier | null;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedTier, setSelectedTier] = useState<UserTier>(tierParam === "premier" ? "premier" : "free");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    // Always sign up as free first; Premier requires payment
    const success = await signup(name, email, password);
    if (success) {
      if (selectedTier === "premier") {
        toast.success("Account created! Complete payment to unlock Premier.");
        navigate("/checkout");
      } else {
        navigate("/dashboard");
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - gradient */}
      <div className="hidden lg:flex lg:w-1/2 sky-gradient-bg items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-primary-foreground/20 animate-pulse-glow"
              style={{
                width: `${20 + Math.random() * 60}px`,
                height: `${20 + Math.random() * 60}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
        <div className="relative text-center text-primary-foreground">
          <Cloud className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-4xl font-display font-bold mb-4">Join SkyPulse</h2>
          <p className="text-lg opacity-90 max-w-md">
            Get weather intelligence powered by AI for every city in Sri Lanka.
          </p>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="flex items-center gap-2 mb-8">
            <Cloud className="h-7 w-7 text-primary" />
            <span className="text-xl font-display font-bold sky-gradient-text">SkyPulse</span>
          </Link>

          <h1 className="text-3xl font-display font-bold mb-2">Create Account</h1>
          <p className="text-muted-foreground mb-8">Start tracking Sri Lanka's weather today</p>

          {/* Tier selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => setSelectedTier("free")}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                selectedTier === "free"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <p className="font-display font-semibold">Standard</p>
              <p className="text-sm text-muted-foreground">Free forever</p>
            </button>
            <button
              onClick={() => setSelectedTier("premier")}
              className={`p-4 rounded-xl border-2 text-left transition-all relative ${
                selectedTier === "premier"
                  ? "border-accent bg-accent/5"
                  : "border-border hover:border-accent/50"
              }`}
            >
              <span className="premium-badge absolute -top-2 right-2">✨</span>
              <p className="font-display font-semibold">Premier</p>
              <p className="text-sm text-muted-foreground">AI-enhanced</p>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1.5">
                <Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <Button type="submit" className="w-full" size="lg">
              {selectedTier === "premier" ? "Create Premier Account ✨" : "Create Free Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;
