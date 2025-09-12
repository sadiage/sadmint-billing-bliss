import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Zap, Star, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Package {
  id: string;
  duration: string;
  price: number;
  speed: string;
  popular?: boolean;
  recommended?: boolean;
  features: string[];
  color: "primary" | "secondary" | "accent";
}

const packages: Package[] = [
  {
    id: "2h",
    duration: "2 Hours",
    price: 15,
    speed: "5 Mbps",
    features: ["Basic Speed", "Single Device", "Standard Support"],
    color: "primary"
  },
  {
    id: "6h",
    duration: "6 Hours",
    price: 35,
    speed: "10 Mbps",
    popular: true,
    features: ["Enhanced Speed", "2 Devices", "Priority Support"],
    color: "secondary"
  },
  {
    id: "24h",
    duration: "24 Hours",
    price: 70,
    speed: "15 Mbps",
    recommended: true,
    features: ["High Speed", "3 Devices", "24/7 Support", "Speed Boost"],
    color: "accent"
  },
  {
    id: "3d",
    duration: "3 Days",
    price: 180,
    speed: "20 Mbps",
    features: ["Ultra Speed", "5 Devices", "Premium Support", "Unlimited Data"],
    color: "primary"
  },
  {
    id: "7d",
    duration: "7 Days",
    price: 350,
    speed: "25 Mbps",
    popular: true,
    features: ["Premium Speed", "Unlimited Devices", "VIP Support", "Gaming Mode"],
    color: "secondary"
  },
  {
    id: "30d",
    duration: "30 Days",
    price: 1200,
    speed: "50 Mbps",
    features: ["Enterprise Speed", "Unlimited Everything", "Dedicated Support", "Business Priority"],
    color: "accent"
  }
];

export const PackageSelector = () => {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSelectPackage = (pkg: Package) => {
    setSelectedPackage(pkg.id);
    toast({
      title: "Package Selected",
      description: `${pkg.duration} package (KSH ${pkg.price}) selected. Proceed to payment.`,
    });
  };

  const getGradientClass = (color: Package["color"]) => {
    switch (color) {
      case "primary": return "bg-gradient-primary";
      case "secondary": return "bg-gradient-secondary";
      case "accent": return "bg-gradient-accent";
    }
  };

  const getBorderClass = (color: Package["color"]) => {
    switch (color) {
      case "primary": return "border-primary/30";
      case "secondary": return "border-secondary/30";
      case "accent": return "border-accent/30";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold gradient-text">Choose Your Plan</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Select the perfect WiFi package for your needs. All packages include high-speed internet and premium support.
        </p>
      </div>

      {/* Package Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <Card 
            key={pkg.id}
            className={`
              glass hover:shadow-premium transition-all duration-300 cursor-pointer transform hover:scale-105
              ${selectedPackage === pkg.id ? `border-2 ${getBorderClass(pkg.color)} shadow-glow` : 'border-glass-border/50'}
            `}
            onClick={() => handleSelectPackage(pkg)}
          >
            <div className="p-6 space-y-4">
              {/* Header with badges */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-lg">{pkg.duration}</span>
                </div>
                <div className="flex gap-2">
                  {pkg.popular && (
                    <Badge className="bg-gradient-secondary text-secondary-foreground">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                  {pkg.recommended && (
                    <Badge className="bg-gradient-accent text-accent-foreground">
                      <Star className="w-3 h-3 mr-1" />
                      Best Value
                    </Badge>
                  )}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold gradient-text">KSH {pkg.price}</span>
                  <span className="text-muted-foreground">/{pkg.duration.toLowerCase()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-accent" />
                  <span className="font-medium">Max Speed: {pkg.speed}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                  Features Included
                </h4>
                <ul className="space-y-2">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div className={`w-2 h-2 rounded-full ${getGradientClass(pkg.color)}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Select Button */}
              <Button 
                className={`
                  w-full font-semibold transition-all duration-300
                  ${selectedPackage === pkg.id 
                    ? `${getGradientClass(pkg.color)} text-white shadow-glow` 
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                  }
                `}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectPackage(pkg);
                }}
              >
                {selectedPackage === pkg.id ? 'Selected' : 'Select Package'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Bottom CTA */}
      {selectedPackage && (
        <div className="glass p-6 rounded-2xl border border-primary/30 shadow-premium animate-fade-in">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-lg">Ready to get connected?</h3>
              <p className="text-muted-foreground">
                Proceed to payment to activate your selected package instantly.
              </p>
            </div>
            <Button className="bg-gradient-primary hover:bg-gradient-primary/90 text-primary-foreground shadow-glow px-8">
              Proceed to Payment
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};