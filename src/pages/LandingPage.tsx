import { Link } from "react-router-dom";
import { Cloud, Zap, BarChart3, Bell, Shield, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import heroImage from "@/assets/hero-weather.jpg";
import { useAuth } from "@/hooks/useAuth";

const features = [
  { icon: Cloud, title: "Real-Time Weather", desc: "Live updates for every city across Sri Lanka" },
  { icon: Sparkles, title: "AI Smart Forecasts", desc: "AI-powered insights that explain weather impact", premier: true },
  { icon: BarChart3, title: "Historical Data", desc: "Access past records for trend analysis", premier: true },
  { icon: Bell, title: "Priority Alerts", desc: "AI-driven notifications for significant weather shifts", premier: true },
  { icon: Shield, title: "Reliable Data", desc: "Data from trusted meteorological sources" },
  { icon: Zap, title: "Lightning Fast", desc: "Zero-latency updates with real-time sync" },
];


const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <Cloud className="h-7 w-7 text-primary" />
            <span className="text-xl font-display font-bold sky-gradient-text">SkyPulse</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 sky-gradient-bg opacity-10" />
        <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              
              <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
                Weather Intelligence{" "}
                <span className="sky-gradient-text">Powered by AI</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                SkyPulse delivers real-time weather data for every city in Sri Lanka, enhanced with AI-powered smart forecasts and personalized alerts.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup">
                  <Button size="lg" className="text-lg px-8">
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/signup?tier=premier">
                  <Button size="lg" variant="outline" className="text-lg px-8 border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                    Go Premier ✨
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={heroImage} alt="SkyPulse Weather Dashboard" width={1920} height={1080} className="w-full" />
              </div>
              <div className="absolute -bottom-4 -left-4 glass-card p-4 animate-float">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">☀️</span>
                  <div>
                    <p className="font-display font-bold text-lg">32°C</p>
                    <p className="text-sm text-muted-foreground">Colombo, LK</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From real-time updates to AI-powered analysis, SkyPulse has it all.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 relative"
              >
                {f.premier && <span className="premium-badge absolute top-4 right-4">Premier</span>}
                <f.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tier Comparison */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Package */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 flex flex-col"
            >
              <h3 className="font-display font-bold text-2xl mb-2">Standard</h3>
              <p className="text-muted-foreground mb-6">Free forever</p>
              <p className="text-4xl font-display font-bold mb-8">$0<span className="text-base font-normal text-muted-foreground">/mo</span></p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Real-time today stats</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> General notifications</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Search all Sri Lanka cities</li>
                <li className="flex items-center gap-3 text-muted-foreground"><span>✗</span> AI Daily Summary</li>
                <li className="flex items-center gap-3 text-muted-foreground"><span>✗</span> 3–4 Day predictive outlook</li>
                <li className="flex items-center gap-3 text-muted-foreground"><span>✗</span> Historical data & trends</li>
                <li className="flex items-center gap-3 text-muted-foreground"><span>✗</span> Priority AI Alerts</li>
              </ul>
              <Link to="/signup">
                <Button variant="outline" size="lg" className="w-full">Get Started Free</Button>
              </Link>
            </motion.div>

            {/* Premier Package */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 flex flex-col border-2 border-accent relative"
            >
              <span className="premium-badge absolute -top-3 right-6">Most Popular</span>
              <h3 className="font-display font-bold text-2xl mb-2">Premier</h3>
              <p className="text-muted-foreground mb-6">Full SkyPulse experience</p>
              <p className="text-4xl font-display font-bold mb-8 sky-gradient-text">$17<span className="text-base font-normal text-muted-foreground">/mo</span></p>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Full data + AI Daily Summary</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> 3–4 Day predictive outlook</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Past records for trend analysis</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Smart Forecasts (AI advice)</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Priority AI Alerts</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Search all Sri Lanka cities</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> General + Priority notifications</li>
              </ul>
              <Link to="/signup?tier=premier">
                <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                  Upgrade to Premier ✨
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Cloud className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-foreground">SkyPulse</span>
          </div>
          <p className="text-sm">© 2025 SkyPulse — Weather Intelligence for Sri Lanka. Group 09, KDU Intake 41.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
