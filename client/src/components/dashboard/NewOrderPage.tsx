import { useState, useEffect, useMemo } from "react";
import { useLocation, useSearch } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Info, CheckCircle } from "lucide-react";
import { services } from "@/lib/data/services";
import { useOrders } from "@/lib/store/orders";
import { useAuth, type User } from "@/lib/store/auth";

interface NewOrderPageProps {
  user: User;
}

export default function NewOrderPage({ user }: NewOrderPageProps) {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const { toast } = useToast();
  const { addOrder } = useOrders();
  const { updateUser } = useAuth();
  
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const serviceId = params.get("service");
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
  }, [searchString]);

  const selectedService = useMemo(() => {
    return services.find((s) => s.id === selectedServiceId);
  }, [selectedServiceId]);

  const totalPrice = useMemo(() => {
    if (!selectedService || !quantity) return 0;
    const qty = parseInt(quantity) || 0;
    return (qty / 1000) * selectedService.rate;
  }, [selectedService, quantity]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!selectedServiceId) {
      newErrors.service = "Please select a service";
    }
    
    if (!link.trim()) {
      newErrors.link = "Link is required";
    } else if (!link.startsWith("http")) {
      newErrors.link = "Please enter a valid URL";
    }
    
    if (!quantity) {
      newErrors.quantity = "Quantity is required";
    } else if (selectedService) {
      const qty = parseInt(quantity);
      if (qty < selectedService.min) {
        newErrors.quantity = `Minimum quantity is ${selectedService.min}`;
      } else if (qty > selectedService.max) {
        newErrors.quantity = `Maximum quantity is ${selectedService.max}`;
      }
    }

    if (totalPrice > user.balance) {
      newErrors.balance = "Insufficient balance";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !selectedService) return;

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    
    addOrder({
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      platform: selectedService.platform,
      link,
      quantity: parseInt(quantity),
      charge: totalPrice,
    });

    updateUser({ balance: user.balance - totalPrice });

    toast({
      title: "Order placed successfully!",
      description: `Your order for ${parseInt(quantity).toLocaleString()} ${selectedService.name} has been submitted.`,
    });

    setIsLoading(false);
    setLocation("/dashboard/orders");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">New Order</h1>
        <p className="text-muted-foreground">Place a new order for SMM services</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="service">Service</Label>
              <Select value={selectedServiceId} onValueChange={setSelectedServiceId}>
                <SelectTrigger data-testid="select-service">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.platform} - {service.name} (${service.rate.toFixed(2)}/1k)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && <p className="text-sm text-destructive">{errors.service}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="link">Link</Label>
              <Input
                id="link"
                placeholder="https://instagram.com/username"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                data-testid="input-link"
              />
              {errors.link && <p className="text-sm text-destructive">{errors.link}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                placeholder={selectedService ? `Min: ${selectedService.min} - Max: ${selectedService.max}` : "Enter quantity"}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                data-testid="input-quantity"
              />
              {errors.quantity && <p className="text-sm text-destructive">{errors.quantity}</p>}
              {selectedService && (
                <p className="text-xs text-muted-foreground">
                  Min: {selectedService.min.toLocaleString()} | Max: {selectedService.max.toLocaleString()}
                </p>
              )}
            </div>

            {errors.balance && (
              <div className="flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                <Info className="h-4 w-4" />
                {errors.balance}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading} data-testid="button-submit-order">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Placing Order...
                </>
              ) : (
                "Place Order"
              )}
            </Button>
          </form>
        </Card>

        <div className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Service</span>
                <span className="font-medium text-foreground">
                  {selectedService?.name || "-"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-medium text-foreground">
                  {quantity ? parseInt(quantity).toLocaleString() : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Rate</span>
                <span className="font-medium text-foreground">
                  ${selectedService?.rate.toFixed(2) || "0.00"}/1k
                </span>
              </div>
              <div className="border-t pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">Total</span>
                  <span className="text-xl font-bold text-primary" data-testid="text-total-price">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Your Balance</h3>
            <p className="text-2xl font-bold text-foreground" data-testid="text-current-balance">
              ${user.balance.toFixed(2)}
            </p>
            {totalPrice > 0 && (
              <p className="mt-2 text-sm text-muted-foreground">
                After order: ${(user.balance - totalPrice).toFixed(2)}
              </p>
            )}
          </Card>

          {selectedService && (
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-success" />
                <div>
                  <h4 className="font-medium text-foreground">Quality Guaranteed</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {selectedService.description}
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
