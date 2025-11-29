import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, ArrowRight } from "lucide-react";
import { SiYoutube, SiInstagram, SiTiktok, SiFacebook, SiX, SiTelegram } from "react-icons/si";
import { services, categories, platforms } from "@/lib/data/services";

const platformIcons: Record<string, React.ElementType> = {
  YouTube: SiYoutube,
  Instagram: SiInstagram,
  TikTok: SiTiktok,
  Facebook: SiFacebook,
  Twitter: SiX,
  Telegram: SiTelegram,
};

const platformColors: Record<string, string> = {
  YouTube: "text-red-500",
  Instagram: "text-pink-500",
  TikTok: "text-foreground",
  Facebook: "text-blue-600",
  Twitter: "text-foreground",
  Telegram: "text-sky-500",
};

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
    const matchesPlatform = selectedPlatform === "all" || service.platform === selectedPlatform;
    return matchesSearch && matchesCategory && matchesPlatform;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Services</h1>
        <p className="text-muted-foreground">Browse and order from our catalog</p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-testid="input-search-services"
            />
          </div>
          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[140px]" data-testid="select-category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="w-[140px]" data-testid="select-platform">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                {platforms.map((plat) => (
                  <SelectItem key={plat} value={plat}>{plat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">Platform</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Rate/1k</TableHead>
                <TableHead className="text-right">Min</TableHead>
                <TableHead className="text-right">Max</TableHead>
                <TableHead className="w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => {
                const Icon = platformIcons[service.platform] || SiInstagram;
                const iconColor = platformColors[service.platform] || "text-primary";
                
                return (
                  <TableRow key={service.id} data-testid={`row-service-${service.id}`}>
                    <TableCell>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                        <Icon className={`h-4 w-4 ${iconColor}`} />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{service.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{service.category}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold text-primary">
                      ${service.rate.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {service.min.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {service.max.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Link href={`/dashboard/new-order?service=${service.id}`}>
                        <Button size="sm" className="gap-1" data-testid={`button-order-service-${service.id}`}>
                          Order
                          <ArrowRight className="h-3 w-3" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
        
        {filteredServices.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">No services found matching your criteria</p>
          </div>
        )}
      </Card>
    </div>
  );
}
