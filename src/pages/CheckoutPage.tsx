import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Cloud, CreditCard, Building2, Lock, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const CheckoutPage = () => {
  const { user, upgradeToPremier, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<"card" | "bank">("card");
  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
    name: "",
    country: "Sri Lanka",
    promoCode: "",
  });

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  const handleInputChange = (field: string, value: string) => {
    if (field === "cardNumber") {
      const digits = value.replace(/\D/g, "").slice(0, 16);
      const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
      setForm((f) => ({ ...f, cardNumber: formatted }));
      return;
    }
    if (field === "expiry") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      const formatted = digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits;
      setForm((f) => ({ ...f, expiry: formatted }));
      return;
    }
    if (field === "cvc") {
      setForm((f) => ({ ...f, cvc: value.replace(/\D/g, "").slice(0, 4) }));
      return;
    }
    setForm((f) => ({ ...f, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // --- UNCOMMENT THIS BLOCK TO RE-ENABLE STRICT CARD VALIDATION ---
    /*
    if (!form.cardNumber || !form.expiry || !form.cvc || !form.name) {
      toast.error("Please fill in all card details");
      return;
    }
    */
    // ----------------------------------------------------------------

    setProcessing(true);
    // Simulate payment processing automatically without validation (Change 800 back to 2000 for realistic delay)
    await new Promise((r) => setTimeout(r, 800));
    await upgradeToPremier();
    setProcessing(false);
    toast.success("Payment successful! Welcome to Premier! 🎉");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)} className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <Cloud className="h-6 w-6 text-primary" />
          <span className="text-lg font-display font-bold sky-gradient-text">SkyPulse</span>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Order Summary */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-sm text-muted-foreground mb-1">Subscribe to Premier</h2>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl font-display font-bold">$17.00</span>
              <span className="text-muted-foreground text-sm">per<br />month</span>
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Premier</p>
                  <p className="text-sm text-muted-foreground">Billed monthly</p>
                </div>
                <span className="font-medium">$17.00</span>
              </div>

              <div className="border-t border-border pt-4 flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">$17.00</span>
              </div>

              <button
                className="text-sm font-medium border border-border rounded-md px-3 py-1.5 hover:bg-secondary/50 transition-colors"
                onClick={() => {
                  const code = prompt("Enter promotion code:");
                  if (code) {
                    toast.info("Promo code applied (demo)");
                  }
                }}
              >
                Add promotion code
              </button>

              <div className="border-t border-border pt-4 flex justify-between">
                <span className="font-semibold">Total due today</span>
                <span className="font-semibold">$17.00</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Payment Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            {/* Contact Info */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Contact information</h3>
              <div className="border border-border rounded-lg px-4 py-3 bg-secondary/30">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">Email</span>
                  <span className="text-sm font-medium">{user?.email}</span>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <h3 className="font-semibold mb-3">Payment method</h3>
            <form onSubmit={handleSubmit} className="border border-border rounded-lg overflow-hidden">
              {/* Method Tabs */}
              <div className="flex border-b border-border">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium flex-1 transition-colors ${
                    paymentMethod === "card" ? "bg-secondary/50" : "hover:bg-secondary/30"
                  }`}
                >
                  <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "card" ? "border-primary" : "border-muted-foreground"
                  }`}>
                    {paymentMethod === "card" && <div className="h-2 w-2 rounded-full bg-primary" />}
                  </div>
                  <CreditCard className="h-4 w-4" />
                  Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("bank")}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium flex-1 transition-colors ${
                    paymentMethod === "bank" ? "bg-secondary/50" : "hover:bg-secondary/30"
                  }`}
                >
                  <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "bank" ? "border-primary" : "border-muted-foreground"
                  }`}>
                    {paymentMethod === "bank" && <div className="h-2 w-2 rounded-full bg-primary" />}
                  </div>
                  <Building2 className="h-4 w-4" />
                  Bank
                </button>
              </div>

              <div className="p-4 space-y-4">
                {paymentMethod === "card" ? (
                  <>
                    {/* Card Number */}
                    <div>
                      <Label className="text-sm text-muted-foreground">Card information</Label>
                      <div className="mt-1 border border-border rounded-lg overflow-hidden">
                        <div className="relative">
                          <Input
                            placeholder="1234 1234 1234 1234"
                            value={form.cardNumber}
                            onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                            className="border-0 rounded-none pr-28 focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                            <div className="w-8 h-5 bg-[#1A1F71] rounded text-[6px] text-white flex items-center justify-center font-bold">VISA</div>
                            <div className="w-8 h-5 bg-[#EB001B] rounded-full relative overflow-hidden">
                              <div className="absolute right-0 w-4 h-5 bg-[#F79E1B] rounded-full" />
                            </div>
                            <div className="w-8 h-5 bg-[#006FCF] rounded text-[5px] text-white flex items-center justify-center font-bold">AMEX</div>
                          </div>
                        </div>
                        <div className="flex border-t border-border">
                          <Input
                            placeholder="MM / YY"
                            value={form.expiry}
                            onChange={(e) => handleInputChange("expiry", e.target.value)}
                            className="border-0 rounded-none flex-1 focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                          <Input
                            placeholder="CVC"
                            value={form.cvc}
                            onChange={(e) => handleInputChange("cvc", e.target.value)}
                            className="border-0 rounded-none flex-1 border-l border-border focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Cardholder Name */}
                    <div>
                      <Label className="text-sm text-muted-foreground">Cardholder name</Label>
                      <Input
                        placeholder="Full name on card"
                        value={form.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    {/* Country */}
                    <div>
                      <Label className="text-sm text-muted-foreground">Country or region</Label>
                      <select
                        value={form.country}
                        onChange={(e) => handleInputChange("country", e.target.value)}
                        className="mt-1 w-full h-10 rounded-md border border-border bg-background px-3 text-sm"
                      >
                        <option>Sri Lanka</option>
                        <option>India</option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Building2 className="h-10 w-10 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">Bank transfer is not available for this demo.</p>
                  </div>
                )}
              </div>

              {/* Submit */}
              <div className="p-4 border-t border-border">
                <Button
                  type="submit"
                  disabled={processing || paymentMethod === "bank"}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base"
                >
                  {processing ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Subscribe — $17.00/mo
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
