"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wind, Play, Pause, RotateCcw } from "lucide-react";

export function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev === 1) {
          // Move to next phase
          if (phase === "inhale") {
            setPhase("hold");
            return 4;
          } else if (phase === "hold") {
            setPhase("exhale");
            return 6;
          } else {
            setPhase("inhale");
            setCycles((c) => c + 1);
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase("inhale");
    setCount(4);
    setCycles(0);
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale":
        return "from-blue-500/20 to-blue-600/20";
      case "hold":
        return "from-yellow-500/20 to-yellow-600/20";
      case "exhale":
        return "from-green-500/20 to-green-600/20";
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case "inhale":
        return "Breathe In";
      case "hold":
        return "Hold";
      case "exhale":
        return "Breathe Out";
    }
  };

  return (
    <Card className={`transition-all ${isActive ? `bg-gradient-to-br ${getPhaseColor()}` : ""}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wind className="h-5 w-5 text-primary" />
          Breathing Exercise
        </CardTitle>
        <CardDescription>4-4-6 breathing technique to manage cravings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Breathing Circle */}
        <div className="flex flex-col items-center justify-center py-8">
          <div
            className={`w-32 h-32 rounded-full border-4 border-primary flex items-center justify-center transition-all duration-1000 ${
              isActive
                ? phase === "inhale"
                  ? "scale-125"
                  : phase === "exhale"
                  ? "scale-75"
                  : "scale-100"
                : "scale-100"
            }`}
          >
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">{count}</p>
              <p className="text-sm text-muted-foreground">{getPhaseText()}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Cycles completed: {cycles}</p>
        </div>

        {/* Controls */}
        <div className="flex gap-3">
          <Button onClick={handleToggle} className="flex-1 gap-2">
            {isActive ? (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start
              </>
            )}
          </Button>
          <Button onClick={handleReset} variant="outline" size="icon">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        {/* Instructions */}
        <div className="text-sm text-muted-foreground space-y-1">
          <p>• Breathe in for 4 seconds</p>
          <p>• Hold for 4 seconds</p>
          <p>• Breathe out for 6 seconds</p>
        </div>
      </CardContent>
    </Card>
  );
}