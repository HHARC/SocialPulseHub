import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, Wallet, Bitcoin, DollarSign, CheckCircle, Loader2 } from "lucide-react";
import { SiPaypal, SiStripe } from "react-icons/si";
import { useAuth, type User } from "@/lib/store/auth";

interface AddFundsPageProps {
  user: User;
}

const paymentMethods = [
  { id: "card", name: "Credit/Debit Card", icon: CreditCard, description: "Visa, Mastercard, Amex" },
  { id: "paypal", name: "PayPal", icon: SiPaypal, description: "Pay with PayPal account" },
  { id: "stripe", name: "Stripe", icon: SiStripe, description: "Multiple payment options" },
  { id: "crypto", name: "Cryptocurrency", icon: Bitcoin, description: "BTC, ETH, USDT" },
];

const presetAmounts = [10, 25, 50, 100, 250, 500];

export default function AddFundsPage({ user }: AddFundsPageProps) {
  const { toast } = useToast();
  const { addBalance } = useAuth();
  
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAddFunds = async () => {
    const value = parseFloat(amount);
    if (!value || value <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid amount to add.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    // todo: remove mock functionality - replace with real payment processing
    await new Promise((r) => setTimeout(r, 1500));
    addBalance(value);
    setIsLoading(false);
    setAmount("");

    toast({
      title: "Funds added successfully!",
      description: `$${value.toFixed(2)} has been added to your balance.`,
    });
  };

  const handleDemoBalance = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    addBalance(50);
    setIsLoading(false);

    toast({
      title: "Demo balance added!",
      description: "$50.00 has been added to your balance for testing.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Add Funds</h1>
        <p className="text-muted-foreground">Top up your balance to place orders</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold text-foreground mb-4">Select Payment Method</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`flex items-center gap-4 rounded-lg border p-4 text-left transition-all hover-elevate ${
                    selectedMethod === method.id
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                  data-testid={`button-method-${method.id}`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    selectedMethod === method.id ? "bg-primary/10" : "bg-muted"
                  }`}>
                    <method.icon className={`h-5 w-5 ${
                      selectedMethod === method.id ? "text-primary" : "text-muted-foreground"
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{method.name}</p>
                    <p className="text-xs text-muted-foreground">{method.description}</p>
                  </div>
                  {selectedMethod === method.id && (
                    <CheckCircle className="ml-auto h-5 w-5 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-foreground mb-4">Enter Amount</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {presetAmounts.map((preset) => (
                  <Button
                    key={preset}
                    variant={amount === preset.toString() ? "default" : "outline"}
                    onClick={() => setAmount(preset.toString())}
                    data-testid={`button-amount-${preset}`}
                  >
                    ${preset}
                  </Button>
                ))}
              </div>

              <div className="space-y-2">
                <Label htmlFor="custom-amount">Custom Amount</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="custom-amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-9"
                    data-testid="input-custom-amount"
                  />
                </div>
              </div>

              <Button
                className="w-full"
                onClick={handleAddFunds}
                disabled={isLoading || !amount}
                data-testid="button-add-funds"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Add $${parseFloat(amount || "0").toFixed(2)} to Balance`
                )}
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Current Balance</h3>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground" data-testid="text-current-balance">
                  ${user.balance.toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">Available balance</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-gold/50 bg-gold/5">
            <h3 className="font-semibold text-foreground mb-2">Demo Mode</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add demo balance to test the platform without real payments.
            </p>
            <Button
              variant="outline"
              className="w-full border-gold text-gold-foreground"
              onClick={handleDemoBalance}
              disabled={isLoading}
              data-testid="button-add-demo-balance"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add $50 Demo Balance"
              )}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
