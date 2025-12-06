import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { generateTimeSeriesData } from "@/data/salesData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-4 border border-border/50">
        <p className="text-sm font-medium text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground capitalize">{entry.name}:</span>
            <span className="font-mono font-medium text-foreground">
              ${(entry.value / 1000).toFixed(1)}K
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const ForecastChart = () => {
  const data = useMemo(() => {
    const fullData = generateTimeSeriesData();
    // Get last 90 days of data for display
    return fullData.slice(-90);
  }, []);

  const todayIndex = data.findIndex(d => d.forecast !== null) - 1;

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Sales Forecast</h3>
          <p className="text-sm text-muted-foreground">Historical data with 45-day prediction</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Actual</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-2" />
            <span className="text-muted-foreground">Forecast</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-1 bg-chart-2/30" />
            <span className="text-muted-foreground">Confidence</span>
          </div>
        </div>
      </div>
      
      <div className="chart-container h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(173, 80%, 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(173, 80%, 50%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(265, 70%, 60%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(265, 70%, 60%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(265, 70%, 60%)" stopOpacity={0.1} />
                <stop offset="95%" stopColor="hsl(265, 70%, 60%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(222, 47%, 16%)" 
              vertical={false}
            />
            <XAxis 
              dataKey="date" 
              stroke="hsl(215, 20%, 55%)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
              }}
              interval={13}
            />
            <YAxis 
              stroke="hsl(215, 20%, 55%)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Confidence interval */}
            <Area
              type="monotone"
              dataKey="upperBound"
              stroke="none"
              fill="url(#confidenceGradient)"
              fillOpacity={1}
            />
            <Area
              type="monotone"
              dataKey="lowerBound"
              stroke="none"
              fill="hsl(var(--background))"
              fillOpacity={1}
            />
            
            {/* Actual sales */}
            <Area
              type="monotone"
              dataKey="actual"
              stroke="hsl(173, 80%, 50%)"
              strokeWidth={2}
              fill="url(#actualGradient)"
              fillOpacity={1}
              dot={false}
              activeDot={{ r: 6, fill: 'hsl(173, 80%, 50%)', stroke: 'hsl(var(--background))', strokeWidth: 2 }}
            />
            
            {/* Forecast */}
            <Area
              type="monotone"
              dataKey="forecast"
              stroke="hsl(265, 70%, 60%)"
              strokeWidth={2}
              strokeDasharray="5 5"
              fill="url(#forecastGradient)"
              fillOpacity={1}
              dot={false}
              activeDot={{ r: 6, fill: 'hsl(265, 70%, 60%)', stroke: 'hsl(var(--background))', strokeWidth: 2 }}
            />
            
            {/* Today reference line */}
            {todayIndex >= 0 && (
              <ReferenceLine
                x={data[todayIndex]?.date}
                stroke="hsl(var(--muted-foreground))"
                strokeDasharray="3 3"
                label={{ 
                  value: 'Today', 
                  position: 'top',
                  fill: 'hsl(215, 20%, 55%)',
                  fontSize: 11
                }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
