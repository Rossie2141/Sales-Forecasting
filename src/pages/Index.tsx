import { Header } from "@/components/dashboard/Header";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ForecastChart } from "@/components/dashboard/ForecastChart";
import { CategoryBreakdown } from "@/components/dashboard/CategoryBreakdown";
import { TopProducts } from "@/components/dashboard/TopProducts";
import { MonthlyTrend } from "@/components/dashboard/MonthlyTrend";
import { AccuracyGauge } from "@/components/dashboard/AccuracyGauge";
import { metrics } from "@/data/salesData";
import { DollarSign, TrendingUp, Target, ShoppingCart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effect */}
      <div className="fixed inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header />

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Total Revenue"
            value={`$${(metrics.totalRevenue / 1000000).toFixed(2)}M`}
            subtitle="Year to date"
            change={metrics.growthRate}
            trend="up"
            icon={<DollarSign className="h-5 w-5" />}
            delay={0}
          />
          <MetricCard
            title="Forecasted Revenue"
            value={`$${(metrics.forecastedRevenue / 1000000).toFixed(2)}M`}
            subtitle="Next 45 days"
            change={10.6}
            trend="up"
            icon={<TrendingUp className="h-5 w-5" />}
            delay={50}
          />
          <MetricCard
            title="Avg. Order Value"
            value={`$${metrics.avgOrderValue}`}
            subtitle="Per transaction"
            change={5.2}
            trend="up"
            icon={<ShoppingCart className="h-5 w-5" />}
            delay={100}
          />
          <MetricCard
            title="Conversion Rate"
            value={`${metrics.conversionRate}%`}
            subtitle="Visitors to buyers"
            change={-0.3}
            trend="down"
            icon={<Target className="h-5 w-5" />}
            delay={150}
          />
        </div>

        {/* Main Chart */}
        <div className="mb-8">
          <ForecastChart />
        </div>

        {/* Secondary Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <CategoryBreakdown />
          </div>
          <AccuracyGauge />
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopProducts />
          <MonthlyTrend />
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Sales Forecasting Dashboard • Data refreshed every 15 minutes • 
            <span className="text-primary ml-1">Model: ARIMA + Prophet Ensemble</span>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
