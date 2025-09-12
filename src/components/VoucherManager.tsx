import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Ticket, Gift, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Voucher {
  id: string;
  code: string;
  value: number;
  duration: string;
  status: 'active' | 'used' | 'expired';
  expiryDate: string;
}

export const VoucherManager = () => {
  const [voucherCode, setVoucherCode] = useState("");
  const [isActivating, setIsActivating] = useState(false);
  const [recentVouchers] = useState<Voucher[]>([
    {
      id: "1",
      code: "WIFI2024ABC",
      value: 150,
      duration: "6 Hours",
      status: 'active',
      expiryDate: "2024-12-31"
    },
    {
      id: "2", 
      code: "PROMO24HRS",
      value: 70,
      duration: "24 Hours",
      status: 'used',
      expiryDate: "2024-12-25"
    },
    {
      id: "3",
      code: "WEEKEND50",
      value: 50,
      duration: "12 Hours", 
      status: 'expired',
      expiryDate: "2024-11-30"
    }
  ]);

  const { toast } = useToast();

  const handleActivateVoucher = async () => {
    if (!voucherCode.trim()) {
      toast({
        title: "Voucher Code Required",
        description: "Please enter a valid voucher code to activate.",
        variant: "destructive",
      });
      return;
    }

    setIsActivating(true);
    
    // Simulate voucher activation
    setTimeout(() => {
      setIsActivating(false);
      setVoucherCode("");
      toast({
        title: "Voucher Activated Successfully",
        description: "Your internet access has been activated. Enjoy browsing!",
      });
    }, 2000);
  };

  const getStatusColor = (status: Voucher['status']) => {
    switch (status) {
      case 'active': return 'bg-gradient-primary text-primary-foreground';
      case 'used': return 'bg-gradient-secondary text-secondary-foreground';
      case 'expired': return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: Voucher['status']) => {
    switch (status) {
      case 'active': return <CheckCircle2 className="w-4 h-4" />;
      case 'used': return <Ticket className="w-4 h-4" />;
      case 'expired': return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold gradient-text">Voucher Manager</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Activate voucher codes to get instant internet access or manage your existing vouchers.
        </p>
      </div>

      {/* Voucher Activation */}
      <Card className="glass border-accent/20 shadow-premium">
        <div className="p-8 space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center">
              <Gift className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Activate Voucher</h3>
              <p className="text-muted-foreground">Enter your voucher code for instant access</p>
            </div>
          </div>

          <div className="glass p-4 rounded-xl border border-accent/20">
            <h4 className="font-semibold mb-2 text-accent">How to Use Vouchers:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Enter your voucher code in the field below</li>
              <li>• Click "Activate Voucher" to redeem</li>
              <li>• Your internet will be activated immediately</li>
              <li>• Check expiry dates to ensure validity</li>
            </ul>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="voucher" className="text-base font-medium">Voucher Code</Label>
              <Input
                id="voucher"
                type="text"
                placeholder="Enter voucher code"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                className="mt-2 glass border-glass-border/50 h-12 font-mono tracking-wider"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Voucher codes are case-sensitive and usually contain letters and numbers
              </p>
            </div>

            <Button 
              onClick={handleActivateVoucher}
              disabled={isActivating || !voucherCode.trim()}
              className="w-full h-12 bg-gradient-accent hover:bg-gradient-accent/90 text-accent-foreground shadow-glow text-lg font-semibold"
            >
              {isActivating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Activating Voucher...
                </>
              ) : (
                <>
                  <Ticket className="mr-2 h-5 w-5" />
                  Activate Voucher
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Voucher History */}
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold">Recent Vouchers</h3>
        
        <div className="grid gap-4">
          {recentVouchers.map((voucher) => (
            <Card key={voucher.id} className="glass border-glass-border/30 hover:border-primary/20 transition-all duration-300">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-glass flex items-center justify-center">
                      <Ticket className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-mono font-semibold text-lg">{voucher.code}</p>
                      <p className="text-muted-foreground">
                        KSH {voucher.value} • {voucher.duration}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-2">
                    <Badge className={getStatusColor(voucher.status)}>
                      {getStatusIcon(voucher.status)}
                      <span className="ml-1 capitalize">{voucher.status}</span>
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      Expires: {voucher.expiryDate}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Get Vouchers CTA */}
      <Card className="glass border-primary/20 shadow-premium">
        <div className="p-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto">
            <Gift className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-semibold">Need More Vouchers?</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Contact our admin team to purchase voucher codes for your business or personal use.
          </p>
          <Badge className="bg-gradient-premium text-primary-foreground px-4 py-2 text-base">
            Admin Contact: +254711933155
          </Badge>
        </div>
      </Card>
    </div>
  );
};