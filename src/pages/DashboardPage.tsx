import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cloud, Search, LogOut, Droplets, Wind, Thermometer, Eye, Gauge, Sun, Lock, Sparkles, BarChart3, Bell, Calendar, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { sriLankanCities, CityWeather } from "@/data/sriLankaCities";
import { fetchWeather, fetchMultipleWeathers } from "@/api/weatherApi";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

const defaultCityNames = ["Colombo", "Kandy", "Galle", "Jaffna", "Nuwara Eliya", "Trincomalee"];

const DashboardPage = () => {
  const { user, logout, isPremier, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCityName, setActiveCityName] = useState<string>("Colombo");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const { data: currentWeather, isLoading: weatherLoading } = useQuery({
    queryKey: ["weather", activeCityName],
    queryFn: () => fetchWeather(activeCityName)
  });

  const { data: defaultCities, isLoading: citiesLoading } = useQuery({
    queryKey: ["defaultCities"],
    queryFn: () => fetchMultipleWeathers(defaultCityNames)
  });

  const filteredCities = searchQuery.length > 0
    ? sriLankanCities.filter((c) => c.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 6)
    : [];

  const handleCitySelect = (cityName: string) => {
    setActiveCityName(cityName);
    setSearchQuery(cityName);
    setShowSuggestions(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    setActiveCityName(searchQuery);
    setShowSuggestions(false);
  };

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  const LockedFeature = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children?: React.ReactNode }) => (
    <div className="glass-card p-6 relative overflow-hidden">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-5 w-5 text-primary" />
        <h3 className="font-display font-semibold">{title}</h3>
        {!isPremier && <Lock className="h-4 w-4 text-accent ml-auto" />}
      </div>
      {isPremier ? (
        children
      ) : (
        <div className="relative">
          <div className="blur-sm opacity-50 pointer-events-none">{children}</div>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/60 backdrop-blur-sm rounded-lg">
            <Lock className="h-8 w-8 text-accent mb-2" />
            <p className="text-sm font-medium mb-2">Premier Feature</p>
            <Link to="/checkout">
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Upgrade to Premier ✨
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );



  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <Cloud className="h-7 w-7 text-primary" />
            <span className="text-xl font-display font-bold sky-gradient-text">SkyPulse</span>
          </Link>
          <div className="flex items-center gap-3">
            {!isPremier && (
              <Button size="sm" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground" onClick={() => navigate("/checkout")}>
                Go Premier ✨
              </Button>
            )}
            {isPremier && <span className="premium-badge">Premier ✨</span>}
            <ThemeToggle />
            <span className="text-sm text-muted-foreground hidden md:block">
              {user?.name}
            </span>
            <Button variant="ghost" size="icon" onClick={() => { logout(); navigate("/"); }}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto mb-10 relative"
        >
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search any city in Sri Lanka..."
                className="pl-12 h-14 text-lg rounded-xl"
              />
            </div>
          </form>
          <AnimatePresence>
            {showSuggestions && filteredCities.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl overflow-hidden z-20"
              >
                {filteredCities.map((city) => (
                  <button
                    key={city}
                    onClick={() => handleCitySelect(city)}
                    className="w-full text-left px-4 py-3 hover:bg-secondary/50 transition-colors flex items-center gap-2"
                  >
                    <Cloud className="h-4 w-4 text-primary" />
                    {city}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Current Weather Card */}
        {weatherLoading || !currentWeather ? (
          <div className="flex justify-center items-center h-64 glass-card mb-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <motion.div
          key={currentWeather.name}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-display font-bold">{currentWeather.name}</h2>
              <p className="text-muted-foreground">{currentWeather.condition}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-6xl">{currentWeather.icon}</span>
              <span className="text-5xl font-display font-bold">{currentWeather.temp}°C</span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { icon: Thermometer, label: "Feels Like", value: `${currentWeather.feelsLike}°C` },
              { icon: Droplets, label: "Humidity", value: `${currentWeather.humidity}%` },
              { icon: Wind, label: "Wind", value: `${currentWeather.windSpeed} km/h` },
              { icon: Gauge, label: "Pressure", value: `${currentWeather.pressure} hPa` },
              { icon: Eye, label: "Visibility", value: `${currentWeather.visibility} km` },
              { icon: Sun, label: "UV Index", value: `${currentWeather.uvIndex}` },
            ].map((stat) => (
              <div key={stat.label} className="bg-secondary/50 rounded-xl p-3 text-center">
                <stat.icon className="h-4 w-4 text-primary mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="font-display font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Premier Features */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <LockedFeature title="AI Smart Forecast" icon={Sparkles}>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {currentWeather.aiSummary}
            </p>
          </LockedFeature>

          <LockedFeature title="3-4 Day Forecast" icon={Calendar}>
            <div className="grid grid-cols-4 gap-2">
              {currentWeather.forecast?.map((day) => (
                <div key={day.day} className="text-center bg-secondary/50 rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">{day.day}</p>
                  <span className="text-xl">{day.icon}</span>
                  <p className="text-xs font-medium">{day.high}°/{day.low}°</p>
                  <p className="text-xs text-primary">{day.rain}% rain</p>
                </div>
              ))}
            </div>
          </LockedFeature>

          <LockedFeature title="Historical Data" icon={BarChart3}>
            <div className="space-y-2">
              {currentWeather.historical?.slice(0, 5).map((h) => (
                <div key={h.date} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{h.date}</span>
                  <span className="font-medium">{h.avgTemp}°C</span>
                  <span className="text-primary">{h.rainfall}mm rain</span>
                </div>
              ))}
            </div>
          </LockedFeature>

          <LockedFeature title="Priority AI Alerts" icon={Bell}>
            <div className="space-y-3">
              {currentWeather.aiAlerts ? (
                currentWeather.aiAlerts.map((alert, idx) => (
                  <div key={idx} className={`border rounded-lg p-3 ${alert.type === 'warning' ? 'bg-accent/10 border-accent/30' : 'bg-primary/10 border-primary/30'}`}>
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="text-xs text-muted-foreground">{alert.message}</p>
                  </div>
                ))
              ) : (
                <>
                  <div className="bg-accent/10 border border-accent/30 rounded-lg p-3">
                    <p className="text-sm font-medium">⚠️ Heavy rainfall expected</p>
                    <p className="text-xs text-muted-foreground">AI predicts 80% chance of heavy rain in the next 6 hours</p>
                  </div>
                  <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
                    <p className="text-sm font-medium">🌡️ Temperature rising</p>
                    <p className="text-xs text-muted-foreground">Expected increase of 4°C by afternoon</p>
                  </div>
                </>
              )}
            </div>
          </LockedFeature>
        </div>
          </>
        )}

        {/* Quick Cities */}
        <h3 className="font-display font-semibold text-lg mb-4">Other Cities</h3>
        {citiesLoading || !defaultCities ? (
          <div className="flex justify-center items-center h-32 glass-card">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {defaultCities.map((city) => (
              <button
                key={city.name}
                onClick={() => handleCitySelect(city.name)}
                className="glass-card p-4 text-center hover:border-primary/50 transition-all cursor-pointer"
              >
                <span className="text-2xl block mb-1">{city.icon}</span>
                <p className="font-display font-medium text-sm">{city.name}</p>
                <p className="text-lg font-bold">{city.temp}°C</p>
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
