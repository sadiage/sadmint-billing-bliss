import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { User, Wifi, Clock, Shield, Settings, Download, Upload, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UserSession {
  id: string;
  startTime: string;
  duration: string;
  dataUsed: string;
  status: 'active' | 'expired';
}

export const UserDashboard = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentSession] = useState<UserSession>({
    id: "session_001",
    startTime: "2024-01-15 14:30",
    duration: "2h 15m remaining",
    dataUsed: "1.2 GB / 5 GB",
    status: 'active'
  });

  const { toast } = useToast();

  const handleLogin = () => {
    if (!username || !password) {
      toast({
        title: "Login Required",
        description: "Please enter both username and password.",
        variant: "destructive",
      });
      return;
    }

    setIsLoggedIn(true);
    toast({
      title: "Login Successful",
      description: "Welcome back! Your session details are shown below.",
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold gradient-text">WiFi Login</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Sign in to access your account and manage your internet connection.
          </p>
        </div>

        {/* Login Form */}
        <Card className="glass border-primary/20 shadow-premium max-w-md mx-auto">
          <div className="p-8 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Secure Login</h3>
                <p className="text-muted-foreground">Access your WiFi account</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="username" className="text-base font-medium">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-2 glass border-glass-border/50 h-12"
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-base font-medium">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 glass border-glass-border/50 h-12"
                />
              </div>

              <Button 
                onClick={handleLogin}
                className="w-full h-12 bg-gradient-primary hover:bg-gradient-primary/90 text-primary-foreground shadow-glow text-lg font-semibold"
              >
                <Shield className="mr-2 h-5 w-5" />
                Login to WiFi
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-bold gradient-text">Account Dashboard</h2>
          <p className="text-muted-foreground text-lg">
            Welcome back, {username}! Manage your connection here.
          </p>
        </div>
        <Button 
          onClick={handleLogout}
          variant="outline"
          className="glass hover:bg-destructive/20 hover:border-destructive/40"
        >
          Logout
        </Button>
      </div>

      {/* Active Session */}
      <Card className="glass border-primary/20 shadow-premium">
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Active Session</h3>
              <p className="text-muted-foreground">Your current internet session details</p>
            </div>
            <div className="ml-auto">
              <Badge className="bg-gradient-primary text-primary-foreground">
                <Wifi className="w-3 h-3 mr-1" />
                Connected
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium">Session Duration</p>
                  <p className="text-2xl font-bold gradient-text">{currentSession.duration}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Session Progress</span>
                  <span>65%</span>
                </div>
                <Progress value={65} className="h-3" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-medium mb-2">Data Usage</p>
                <p className="text-lg font-semibold">{currentSession.dataUsed}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Used</span>
                    <span>24%</span>
                  </div>
                  <Progress value={24} className="h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Connection Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass border-secondary/20">
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-secondary flex items-center justify-center">
                <Download className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-medium">Download Speed</p>
                <p className="text-2xl font-bold text-secondary">15.2 Mbps</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="glass border-accent/20">
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-accent flex items-center justify-center">
                <Upload className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="font-medium">Upload Speed</p>
                <p className="text-2xl font-bold text-accent">8.7 Mbps</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="glass border-primary/20">
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Wifi className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium">Signal Strength</p>
                <p className="text-2xl font-bold text-primary">Excellent</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="glass border-glass-border/30">
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button className="h-12 bg-gradient-secondary hover:bg-gradient-secondary/90 text-secondary-foreground">
              Extend Session
            </Button>
            <Button variant="outline" className="h-12 glass hover:bg-muted/20">
              View Usage History
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};