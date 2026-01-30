'use client';

import { useState } from 'react';
import { MARKETS, DEFAULT_MARKET, TrendDirection } from '@/lib/mock-data';
import { InsightCard } from '@/components/insight-card';
import { RiskSignalCard } from '@/components/risk-signal-card';
import { MarketAlert } from '@/components/market-alert';
import { MarketSelectorPanel } from '@/components/market-selector-panel';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const [selectedMarkets, setSelectedMarkets] = useState([DEFAULT_MARKET]);
  const [focusedMarket, setFocusedMarket] = useState(DEFAULT_MARKET);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedMarket, setSelectedMarket] = useState(DEFAULT_MARKET);

  const getTrendColor = (trend: TrendDirection) => {
    switch (trend) {
      case 'bullish':
        return 'text-success bg-success/10 border-success/30';
      case 'bearish':
        return 'text-danger bg-danger/10 border-danger/30';
      case 'neutral':
        return 'text-warning bg-warning/10 border-warning/30';
      default:
        return '';
    }
  };

  const getTrendLabel = (trend: TrendDirection) => {
    switch (trend) {
      case 'bullish':
        return '↑ Bullish';
      case 'bearish':
        return '↓ Bearish';
      case 'neutral':
        return '→ Neutral';
      default:
        return trend;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="space-y-8 p-6 md:p-8">
        {/* Market Selector Panel */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-foreground">Markets & Topics Selector</h2>
          <MarketSelectorPanel
            selectedMarkets={selectedMarkets}
            onAddMarket={(market) => {
              setSelectedMarkets([...selectedMarkets, market]);
              setFocusedMarket(market);
            }}
            onRemoveMarket={(marketId) => {
              const filtered = selectedMarkets.filter((m) => m.id !== marketId);
              setSelectedMarkets(filtered);
              if (focusedMarket.id === marketId && filtered.length > 0) {
                setFocusedMarket(filtered[0]);
              }
            }}
          />
        </section>

        {/* Main Content - Focused on Selected Market */}
        {selectedMarkets.length > 0 && (
          <main className="space-y-8">
            {/* Focused Market Selector - if multiple selected */}
            {selectedMarkets.length > 1 && (
              <div className="flex gap-2 flex-wrap">
                {selectedMarkets.map((market) => (
                  <Button
                    key={market.id}
                    onClick={() => setFocusedMarket(market)}
                    variant={focusedMarket.id === market.id ? 'default' : 'outline'}
                    className={`transition-all ${
                      focusedMarket.id === market.id
                        ? 'bg-blue-600 text-white dark:bg-blue-500'
                        : 'border-blue-300 dark:border-blue-700 text-foreground'
                    }`}
                  >
                    {market.name}
                  </Button>
                ))}
              </div>
            )}

            {/* Trend Direction - Most Prominent */}
            <div className={`rounded-lg border-2 p-6 ${getTrendColor(focusedMarket.trendDirection)}`}>
              <div className="mb-2">
                <Badge
                  variant="outline"
                  className={`text-xs font-bold border-current ${
                    focusedMarket.trendDirection === 'bullish'
                      ? 'bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : focusedMarket.trendDirection === 'bearish'
                        ? 'bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200'
                        : 'bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}
                >
                  {getTrendLabel(focusedMarket.trendDirection)}
                </Badge>
              </div>
              <h2 className="mb-2 text-3xl font-bold">{focusedMarket.name}</h2>
              <p className="text-base opacity-90">{focusedMarket.trendRationale}</p>
            </div>

            {/* Alerts Section */}
            {focusedMarket.alerts.length > 0 && (
              <div>
                <h3 className="mb-4 text-lg font-bold text-foreground uppercase tracking-wide">Active Alerts</h3>
                <div className="grid gap-4">
                  {focusedMarket.alerts.map((alert) => (
                    <MarketAlert key={alert.id} alert={alert} />
                  ))}
                </div>
              </div>
            )}

            {/* Top Insights Section */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-foreground uppercase tracking-wide">Top Actionable Insights</h3>
              <div className="grid gap-4">
                {focusedMarket.insights.slice(0, 3).map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
              </div>
            </div>

            {/* Risk Signals Section */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-foreground uppercase tracking-wide">Risk Signals</h3>
              <div className="grid gap-3">
                {focusedMarket.riskSignals.map((risk) => (
                  <RiskSignalCard key={risk.id} risk={risk} />
                ))}
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
