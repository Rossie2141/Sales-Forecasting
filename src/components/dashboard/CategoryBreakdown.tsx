import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { categoryData } from "@/data/salesData";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="glass-card p-3 border border-border/50">
        <p className="text-sm font-medium text-foreground">{data.name}</p>
        <p className="text-lg font-mono font-semibold text-foreground">
          ${(data.value / 1000000).toFixed(2)}M
        </p>
      </div>
    );
  }
  return null;
};

export const CategoryBreakdown = () => {
  const total = categoryData.reduce((sum, cat) => sum + cat.value, 0);

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Category Performance</h3>
        <p className="text-sm text-muted-foreground">Revenue distribution by category</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative w-48 h-48 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-mono font-semibold text-foreground">
              ${(total / 1000000).toFixed(1)}M
            </span>
            <span className="text-xs text-muted-foreground">Total</span>
          </div>
        </div>

        <div className="flex-1 space-y-3">
          {categoryData.map((category, index) => (
            <div
              key={category.name}
              className="flex items-center justify-between group animate-slide-in"
              style={{ animationDelay: `${400 + index * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-sm text-foreground">{category.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono text-muted-foreground">
                  ${(category.value / 1000000).toFixed(2)}M
                </span>
                <div
                  className={cn(
                    "flex items-center gap-1 text-xs font-medium",
                    category.growth >= 0 ? "text-success" : "text-destructive"
                  )}
                >
                  {category.growth >= 0 ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  <span>{Math.abs(category.growth)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
