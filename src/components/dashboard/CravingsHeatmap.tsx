"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame } from "lucide-react";

interface Craving {
  id: number;
  loggedAt: string;
  intensity: number;
}

interface CravingsHeatmapProps {
  cravings: Craving[];
}

export function CravingsHeatmap({ cravings }: CravingsHeatmapProps) {
  // Group cravings by hour
  const hourlyData = Array.from({ length: 24 }, (_, hour) => {
    const hourCravings = cravings.filter((c) => {
      const cravingHour = new Date(c.loggedAt).getHours();
      return cravingHour === hour;
    });

    return {
      hour,
      count: hourCravings.length,
      avgIntensity: hourCravings.length > 0
        ? hourCravings.reduce((sum, c) => sum + c.intensity, 0) / hourCravings.length
        : 0,
    };
  });

  const maxCount = Math.max(...hourlyData.map((d) => d.count), 1);

  const getIntensityColor = (count: number, avgIntensity: number) => {
    if (count === 0) return "bg-muted";
    const normalizedIntensity = avgIntensity / 10;
    const normalizedCount = count / maxCount;
    const combined = (normalizedIntensity + normalizedCount) / 2;

    if (combined > 0.7) return "bg-red-500";
    if (combined > 0.5) return "bg-orange-500";
    if (combined > 0.3) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-orange-500" />
          Cravings Heatmap
        </CardTitle>
        <CardDescription>When do cravings hit you most?</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Hour labels */}
          <div className="grid grid-cols-12 gap-1 text-xs text-muted-foreground">
            {["12AM", "3AM", "6AM", "9AM", "12PM", "3PM", "6PM", "9PM"].map((label, i) => (
              <div key={i} className="col-span-3 text-center">
                {label}
              </div>
            ))}
          </div>

          {/* Heatmap */}
          <div className="grid grid-cols-24 gap-1">
            {hourlyData.map(({ hour, count, avgIntensity }) => (
              <div
                key={hour}
                className={`aspect-square rounded ${getIntensityColor(count, avgIntensity)} transition-all hover:scale-110 cursor-pointer`}
                title={`${hour}:00 - ${count} cravings (avg intensity: ${avgIntensity.toFixed(1)})`}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 text-xs">
            <span className="text-muted-foreground">Less</span>
            <div className="flex gap-1">
              <div className="w-4 h-4 rounded bg-muted" />
              <div className="w-4 h-4 rounded bg-green-500" />
              <div className="w-4 h-4 rounded bg-yellow-500" />
              <div className="w-4 h-4 rounded bg-orange-500" />
              <div className="w-4 h-4 rounded bg-red-500" />
            </div>
            <span className="text-muted-foreground">More</span>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{cravings.length}</p>
              <p className="text-sm text-muted-foreground">Total Cravings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                {cravings.length > 0
                  ? (cravings.reduce((sum, c) => sum + c.intensity, 0) / cravings.length).toFixed(1)
                  : "0"}
              </p>
              <p className="text-sm text-muted-foreground">Avg Intensity</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}