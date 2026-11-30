import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Receipt, Ticket, User, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

const PHONE_RE = /^[+]?[0-9]{10,15}$/;

const AuthForm = () => {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  const signIn = async () => {
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) toast({ title: "Sign-in failed", description: error.message, variant: "destructive" });
  };

  const signUp = async () => {
    if (!fullName.trim() || !PHONE_RE.test(phone.trim())) {
      toast({ title: "Check your details", description: "Enter your name and a valid M-Pesa number, e.g. 0712345678.", variant: "destructive" });
      return;
    }
    if (password.length < 8) {
      toast({ title: "Password too short", description: "Use at least 8 characters.", variant: "destructive" });
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: { full_name: fullName.trim(), phone: phone.trim() },
      },
    });
    setBusy(false);
    if (error) toast({ title: "Sign-up failed", description: error.message, variant: "destructive" });
    else toast({ title: "Check your email", description: "Confirm your address to finish creating your account." });
  };

  const oauth = async (provider: "google" | "lovable") => {
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
    if (result.error) toast({ title: "Sign-in failed", description: result.error.message, variant: "destructive" });
  };

  const field = "mt-2 glass border-glass-border/50 h-12";

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold gradient-text">Your Account</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Sign in to see your payments and WiFi vouchers.
        </p>
      </div>
      <Card className="glass border-primary/20 shadow-premium max-w-md mx-auto">
        <div className="p-8 space-y-6">
          <Tabs defaultValue="signin">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Create account</TabsTrigger>
            </TabsList>
            <div className="space-y-4 mt-6">
              <TabsContent value="signup" className="space-y-4 mt-0">
                <div>
                  <Label htmlFor="fullName">Full name</Label>
                  <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} className={field} />
                </div>
                <div>
                  <Label htmlFor="phone">M-Pesa phone number</Label>
                  <Input id="phone" placeholder="0712345678" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
                </div>
              </TabsContent>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
              </div>
              <TabsContent value="signin" className="mt-0">
                <Button onClick={signIn} disabled={busy} className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow text-lg font-semibold">
                  {busy ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Shield className="mr-2 h-5 w-5" />}
                  Sign in
                </Button>
              </TabsContent>
              <TabsContent value="signup" className="mt-0">
                <Button onClick={signUp} disabled={busy} className="w-full h-12 bg-gradient-primary text-primary-foreground shadow-glow text-lg font-semibold">
                  {busy && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                  Create account
                </Button>
              </TabsContent>
            </div>
          </Tabs>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="glass" onClick={() => oauth("google")}>Google</Button>
            <Button variant="outline" className="glass" onClick={() => oauth("lovable")}>Lovable</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

const statusTone: Record<string, string> = {
  paid: "bg-primary/20 text-primary",
  active: "bg-primary/20 text-primary",
  payment_pending: "bg-accent/20 text-accent",
  queued: "bg-accent/20 text-accent",
};

const AccountView = ({ session }: { session: Session }) => {
  const userId = session.user.id;
  const profile = useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("full_name, phone").eq("user_id", userId).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const orders = useQuery({
    queryKey: ["orders", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("billing_orders")
        .select("id, package_id, amount_kes, status, mpesa_receipt_number, created_at")
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data;
    },
  });
  const vouchers = useQuery({
    queryKey: ["vouchers", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("vouchers")
        .select("id, package_id, username, status, created_at")
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data;
    },
  });

  const empty = (text: string) => <p className="text-muted-foreground text-sm py-4">{text}</p>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-4xl font-bold gradient-text">Account</h2>
          <p className="text-muted-foreground text-lg">
            Welcome, {profile.data?.full_name || session.user.email}
          </p>
        </div>
        <Button variant="outline" className="glass" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </div>

      <Card className="glass border-primary/20 p-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
          <User className="w-6 h-6 text-primary-foreground" />
        </div>
        <div className="text-sm">
          <p className="font-semibold">{session.user.email}</p>
          <p className="text-muted-foreground">M-Pesa: {profile.data?.phone || "not set"}</p>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="glass border-secondary/20 p-6">
          <h3 className="text-xl font-semibold flex items-center gap-2 mb-2"><Receipt className="w-5 h-5" />Payments</h3>
          {orders.isLoading ? <Loader2 className="animate-spin" /> : !orders.data?.length ? empty("No payments yet.") : (
            <ul className="divide-y divide-border/40">
              {orders.data.map((o) => (
                <li key={o.id} className="py-3 flex justify-between text-sm">
                  <span>{o.package_id} · KES {o.amount_kes}<br /><span className="text-muted-foreground">{new Date(o.created_at).toLocaleString("en-KE", { timeZone: "Africa/Nairobi" })}</span></span>
                  <Badge className={statusTone[o.status] ?? "bg-destructive/20 text-destructive"}>{o.status.replace("_", " ")}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="glass border-accent/20 p-6">
          <h3 className="text-xl font-semibold flex items-center gap-2 mb-2"><Ticket className="w-5 h-5" />WiFi vouchers</h3>
          {vouchers.isLoading ? <Loader2 className="animate-spin" /> : !vouchers.data?.length ? empty("No vouchers yet. Buy a package to get one.") : (
            <ul className="divide-y divide-border/40">
              {vouchers.data.map((v) => (
                <li key={v.id} className="py-3 flex justify-between text-sm">
                  <span className="font-mono">{v.username}<br /><span className="text-muted-foreground font-sans">{v.package_id}</span></span>
                  <Badge className={statusTone[v.status] ?? "bg-muted text-muted-foreground"}>{v.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
};

export const UserDashboard = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!ready) return <div className="flex justify-center py-20"><Loader2 className="animate-spin" /></div>;
  return session ? <AccountView session={session} /> : <AuthForm />;
};
