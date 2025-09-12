import { useState } from "react";
import { PackageSelector } from "./PackageSelector";
import { PaymentProcessor } from "./PaymentProcessor";
import { VoucherManager } from "./VoucherManager";
import { UserDashboard } from "./UserDashboard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wifi, CreditCard, Ticket, User, Menu } from "lucide-react";

export const BillingDashboard = () => {
  const [activeTab, setActiveTab] = useState("packages");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass border-b border-glass-border/30 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <Wifi className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">Sadmint Tech</h1>
                <p className="text-sm text-muted-foreground">Premium WiFi Solutions</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="md:hidden glass hover:bg-primary/20"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Navigation */}
          <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block mb-8`}>
            <TabsList className="grid w-full grid-cols-4 glass p-2 h-auto">
              <TabsTrigger 
                value="packages" 
                className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                <Wifi className="w-5 h-5" />
                <span className="text-xs font-medium">Packages</span>
              </TabsTrigger>
              <TabsTrigger 
                value="payment" 
                className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-gradient-secondary data-[state=active]:text-secondary-foreground"
              >
                <CreditCard className="w-5 h-5" />
                <span className="text-xs font-medium">Payment</span>
              </TabsTrigger>
              <TabsTrigger 
                value="vouchers" 
                className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-gradient-accent data-[state=active]:text-accent-foreground"
              >
                <Ticket className="w-5 h-5" />
                <span className="text-xs font-medium">Vouchers</span>
              </TabsTrigger>
              <TabsTrigger 
                value="account" 
                className="flex flex-col items-center gap-2 p-4 data-[state=active]:bg-gradient-premium data-[state=active]:text-primary-foreground"
              >
                <User className="w-5 h-5" />
                <span className="text-xs font-medium">Account</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Tab Content */}
          <div className="animate-fade-in">
            <TabsContent value="packages" className="mt-0">
              <PackageSelector />
            </TabsContent>
            <TabsContent value="payment" className="mt-0">
              <PaymentProcessor />
            </TabsContent>
            <TabsContent value="vouchers" className="mt-0">
              <VoucherManager />
            </TabsContent>
            <TabsContent value="account" className="mt-0">
              <UserDashboard />
            </TabsContent>
          </div>
        </Tabs>
      </main>

      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" />
      </div>
    </div>
  );
};