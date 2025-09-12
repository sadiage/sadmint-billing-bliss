import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Smartphone, CreditCard, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const PaymentProcessor = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [mpesaCode, setMpesaCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const { toast } = useToast();

  const handleMpesaPayment = async () => {
    if (!phoneNumber) {
      toast({
        title: "Phone Number Required",
        description: "Please enter your M-Pesa phone number to proceed.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('processing');

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentStatus('success');
      toast({
        title: "Payment Initiated",
        description: "Check your phone for M-Pesa payment prompt. Complete within 2 minutes.",
      });
    }, 2000);
  };

  const handleReconnect = async () => {
    if (!mpesaCode) {
      toast({
        title: "M-Pesa Code Required",
        description: "Please enter the M-Pesa transaction code to reconnect.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate reconnection
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Reconnection Successful",
        description: "Your internet access has been restored. Enjoy browsing!",
      });
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold gradient-text">Secure Payment</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Complete your payment securely using M-Pesa or manage your existing connection.
        </p>
      </div>

      <Tabs defaultValue="payment" className="w-full">
        <TabsList className="grid w-full grid-cols-2 glass p-2">
          <TabsTrigger value="payment" className="data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground">
            New Payment
          </TabsTrigger>
          <TabsTrigger value="reconnect" className="data-[state=active]:bg-gradient-secondary data-[state=active]:text-secondary-foreground">
            Reconnect
          </TabsTrigger>
        </TabsList>

        {/* New Payment */}
        <TabsContent value="payment" className="space-y-6 mt-8">
          <Card className="glass border-primary/20 shadow-premium">
            <div className="p-8 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">M-Pesa Payment</h3>
                  <p className="text-muted-foreground">Pay securely using your mobile money</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="phone" className="text-base font-medium">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="0712345678"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="mt-2 glass border-glass-border/50 h-12"
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    Enter your M-Pesa registered phone number
                  </p>
                </div>

                <div className="glass p-4 rounded-xl border border-accent/20">
                  <h4 className="font-semibold mb-2 text-accent">How to Pay:</h4>
                  <ol className="text-sm space-y-1 text-muted-foreground">
                    <li>1. Enter your M-Pesa phone number</li>
                    <li>2. Click "Pay Now" below</li>
                    <li>3. Enter your M-Pesa PIN on your phone</li>
                    <li>4. Wait 30 seconds for authentication</li>
                    <li>5. Your internet will activate automatically</li>
                  </ol>
                </div>

                {paymentStatus === 'success' && (
                  <div className="flex items-center gap-3 p-4 glass border-primary/30 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium">Payment prompt sent!</p>
                      <p className="text-sm text-muted-foreground">Complete the payment on your phone</p>
                    </div>
                  </div>
                )}

                <Button 
                  onClick={handleMpesaPayment}
                  disabled={isProcessing || !phoneNumber}
                  className="w-full h-12 bg-gradient-primary hover:bg-gradient-primary/90 text-primary-foreground shadow-glow text-lg font-semibold"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      <Smartphone className="mr-2 h-5 w-5" />
                      Pay Now
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Customer Support */}
          <Card className="glass border-accent/20">
            <div className="p-6">
              <h4 className="font-semibold mb-2 gradient-text">Need Help?</h4>
              <p className="text-muted-foreground mb-4">
                Contact our customer care team for payment assistance
              </p>
              <Badge className="bg-gradient-accent text-accent-foreground">
                Customer Care: +254711933155
              </Badge>
            </div>
          </Card>
        </TabsContent>

        {/* Reconnect */}
        <TabsContent value="reconnect" className="space-y-6 mt-8">
          <Card className="glass border-secondary/20 shadow-premium">
            <div className="p-8 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-secondary flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Reconnect Account</h3>
                  <p className="text-muted-foreground">Use your previous M-Pesa transaction code</p>
                </div>
              </div>

              <div className="glass p-4 rounded-xl border border-secondary/20">
                <p className="text-sm text-muted-foreground">
                  Enter the M-Pesa transaction code from your payment confirmation SMS
                  (e.g., QAH9QWWZRR)
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="mpesa-code" className="text-base font-medium">M-Pesa Transaction Code</Label>
                  <Input
                    id="mpesa-code"
                    type="text"
                    placeholder="Enter M-Pesa code you paid with"
                    value={mpesaCode}
                    onChange={(e) => setMpesaCode(e.target.value.toUpperCase())}
                    className="mt-2 glass border-glass-border/50 h-12 font-mono"
                  />
                </div>

                <Button 
                  onClick={handleReconnect}
                  disabled={isProcessing || !mpesaCode}
                  className="w-full h-12 bg-gradient-secondary hover:bg-gradient-secondary/90 text-secondary-foreground shadow-glow text-lg font-semibold"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Reconnecting...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="mr-2 h-5 w-5" />
                      Reconnect
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};