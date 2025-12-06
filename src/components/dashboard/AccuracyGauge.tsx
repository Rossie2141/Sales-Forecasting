import { metrics } from "@/data/salesData";

export const AccuracyGauge = () => {
  const accuracy = metrics.forecastAccuracy;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (accuracy / 100) * circumference;

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '350ms' }}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Forecast Accuracy</h3>
        <p className="text-sm text-muted-foreground">Model performance metric</p>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="hsl(222, 47%, 14%)"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#accuracyGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="accuracyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(173, 80%, 50%)" />
                <stop offset="100%" stopColor="hsl(142, 76%, 45%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-mono font-bold text-foreground">
              {accuracy}%
            </span>
            <span className="text-xs text-muted-foreground">accuracy</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-xs text-muted-foreground">MAE</p>
          <p className="text-lg font-mono font-semibold text-foreground">$1,234</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">RMSE</p>
          <p className="text-lg font-mono font-semibold text-foreground">$2,156</p>
        </div>
      </div>
    </div>
  );
};
