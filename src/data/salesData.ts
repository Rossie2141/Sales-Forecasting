// Mock data for Sales Forecasting Dashboard
// Structured to match typical Python time series API responses

export interface SalesDataPoint {
  date: string;
  actual: number | null;
  forecast: number | null;
  lowerBound: number | null;
  upperBound: number | null;
}

export interface CategoryData {
  name: string;
  value: number;
  growth: number;
  color: string;
}

export interface ProductData {
  id: string;
  name: string;
  revenue: number;
  units: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
}

// Generate historical + forecast data (simulating ARIMA/Prophet output)
export const generateTimeSeriesData = (): SalesDataPoint[] => {
  const data: SalesDataPoint[] = [];
  const startDate = new Date('2024-01-01');
  const today = new Date('2024-11-15');
  
  // Historical data with seasonal pattern
  for (let i = 0; i < 320; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    if (date > today) break;
    
    const baseValue = 50000 + i * 50;
    const seasonality = Math.sin((i / 30) * Math.PI) * 8000;
    const weekendDip = [0, 6].includes(date.getDay()) ? -5000 : 0;
    const noise = (Math.random() - 0.5) * 4000;
    
    data.push({
      date: date.toISOString().split('T')[0],
      actual: Math.round(baseValue + seasonality + weekendDip + noise),
      forecast: null,
      lowerBound: null,
      upperBound: null,
    });
  }
  
  // Forecast data (next 45 days)
  const lastActual = data[data.length - 1].actual!;
  for (let i = 1; i <= 45; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    const trend = i * 80;
    const seasonality = Math.sin(((data.length + i) / 30) * Math.PI) * 8000;
    const forecastValue = lastActual + trend + seasonality;
    const uncertainty = i * 200;
    
    data.push({
      date: date.toISOString().split('T')[0],
      actual: null,
      forecast: Math.round(forecastValue),
      lowerBound: Math.round(forecastValue - uncertainty),
      upperBound: Math.round(forecastValue + uncertainty),
    });
  }
  
  return data;
};

export const categoryData: CategoryData[] = [
  { name: 'Electronics', value: 2450000, growth: 12.5, color: 'hsl(173, 80%, 50%)' },
  { name: 'Clothing', value: 1890000, growth: 8.2, color: 'hsl(265, 70%, 60%)' },
  { name: 'Home & Garden', value: 1250000, growth: -2.1, color: 'hsl(38, 92%, 50%)' },
  { name: 'Sports', value: 980000, growth: 15.8, color: 'hsl(142, 76%, 45%)' },
  { name: 'Beauty', value: 720000, growth: 22.3, color: 'hsl(340, 80%, 55%)' },
];

export const topProducts: ProductData[] = [
  { id: '1', name: 'Wireless Headphones Pro', revenue: 458000, units: 12450, trend: 'up', change: 23.5 },
  { id: '2', name: 'Smart Watch Series X', revenue: 392000, units: 8920, trend: 'up', change: 18.2 },
  { id: '3', name: 'Laptop Stand Ergonomic', revenue: 285000, units: 15680, trend: 'stable', change: 2.1 },
  { id: '4', name: 'Bluetooth Speaker Mini', revenue: 234000, units: 21340, trend: 'down', change: -5.8 },
  { id: '5', name: 'USB-C Hub Premium', revenue: 198000, units: 9870, trend: 'up', change: 12.4 },
];

export const metrics = {
  totalRevenue: 8245000,
  forecastedRevenue: 9120000,
  growthRate: 10.6,
  forecastAccuracy: 94.2,
  avgOrderValue: 127.5,
  conversionRate: 3.8,
};

// Monthly aggregated data for overview
export const monthlyData = [
  { month: 'Jan', actual: 680000, forecast: 675000 },
  { month: 'Feb', actual: 720000, forecast: 710000 },
  { month: 'Mar', actual: 810000, forecast: 795000 },
  { month: 'Apr', actual: 780000, forecast: 800000 },
  { month: 'May', actual: 850000, forecast: 840000 },
  { month: 'Jun', actual: 920000, forecast: 900000 },
  { month: 'Jul', actual: 880000, forecast: 890000 },
  { month: 'Aug', actual: 950000, forecast: 945000 },
  { month: 'Sep', actual: 1020000, forecast: 1000000 },
  { month: 'Oct', actual: 1080000, forecast: 1060000 },
  { month: 'Nov', actual: 555000, forecast: 1120000 },
  { month: 'Dec', actual: null, forecast: 1250000 },
];
