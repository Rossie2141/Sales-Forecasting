import { Button } from "@/components/ui/button";
import { Calendar, RefreshCw, Download, Settings } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Header = () => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Sales <span className="gradient-text">Forecasting</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Real-time prediction and trend analysis dashboard
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Select defaultValue="30d">
          <SelectTrigger className="w-[140px] bg-secondary border-border">
            <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="icon" className="bg-secondary border-border">
          <RefreshCw className="h-4 w-4" />
        </Button>

        <Button variant="outline" size="icon" className="bg-secondary border-border">
          <Download className="h-4 w-4" />
        </Button>

        <Button variant="outline" size="icon" className="bg-secondary border-border">
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
};
