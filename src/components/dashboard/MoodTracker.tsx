"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Smile, Meh, Frown, CloudRain, Angry, Heart, Loader2 } from "lucide-react";
import { toast } from "sonner";

const moods = [
  { id: "happy", label: "Happy", icon: Smile, color: "text-green-500" },
  { id: "calm", label: "Calm", icon: Heart, color: "text-blue-500" },
  { id: "anxious", label: "Anxious", icon: Meh, color: "text-yellow-500" },
  { id: "stressed", label: "Stressed", icon: Frown, color: "text-orange-500" },
  { id: "sad", label: "Sad", icon: CloudRain, color: "text-gray-500" },
  { id: "angry", label: "Angry", icon: Angry, color: "text-red-500" },
];

interface MoodTrackerProps {
  onMoodLogged?: () => void;
}

export function MoodTracker({ onMoodLogged }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selectedMood) {
      toast.error("Please select a mood");
      return;
    }

    try {
      setIsSubmitting(true);
      const token = localStorage.getItem("bearer_token");
      
      const response = await fetch("/api/mood-logs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mood: selectedMood,
          intensity,
          notes: notes || null,
        }),
      });

      if (!response.ok) throw new Error("Failed to log mood");

      toast.success("Mood logged successfully! 🎉");
      setSelectedMood(null);
      setIntensity(5);
      setNotes("");
      
      if (onMoodLogged) {
        onMoodLogged();
      }
    } catch (error) {
      console.error("Error logging mood:", error);
      toast.error("Failed to log mood");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>How are you feeling?</CardTitle>
        <CardDescription>Track your emotional journey</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Mood Selection */}
        <div className="grid grid-cols-3 gap-4">
          {moods.map((mood) => {
            const Icon = mood.icon;
            const isSelected = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(mood.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-muted hover:border-primary/50"
                }`}
              >
                <Icon className={`h-8 w-8 ${isSelected ? "text-primary" : mood.color}`} />
                <span className="text-sm font-medium">{mood.label}</span>
              </button>
            );
          })}
        </div>

        {/* Intensity Slider */}
        {selectedMood && (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium">Intensity</label>
              <span className="text-2xl font-bold text-primary">{intensity}</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
        )}

        {/* Notes */}
        {selectedMood && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Notes (Optional)</label>
            <Textarea
              placeholder="What's on your mind?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        )}

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={!selectedMood || isSubmitting}
          className="w-full"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Logging...
            </>
          ) : (
            "Log Mood"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}