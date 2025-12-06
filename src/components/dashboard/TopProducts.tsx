import { topProducts } from "@/data/salesData";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export const TopProducts = () => {
  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Top Performing Products</h3>
        <p className="text-sm text-muted-foreground">Revenue leaders this period</p>
      </div>

      <div className="space-y-4">
        {topProducts.map((product, index) => {
          const TrendIcon = product.trend === 'up' ? TrendingUp : product.trend === 'down' ? TrendingDown : Minus;
          
          return (
            <div
              key={product.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors animate-slide-in"
              style={{ animationDelay: `${500 + index * 50}ms` }}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary font-mono font-semibold text-sm">
                {index + 1}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {product.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {product.units.toLocaleString()} units sold
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm font-mono font-semibold text-foreground">
                  ${(product.revenue / 1000).toFixed(0)}K
                </p>
                <div
                  className={cn(
                    "flex items-center justify-end gap-1 text-xs",
                    product.trend === 'up' && "text-success",
                    product.trend === 'down' && "text-destructive",
                    product.trend === 'stable' && "text-muted-foreground"
                  )}
                >
                  <TrendIcon className="h-3 w-3" />
                  <span>{product.change > 0 ? '+' : ''}{product.change}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
