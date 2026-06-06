"use client";

import { useState } from "react";
import { Map, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/layout/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export interface RoadmapItemData {
  id: string;
  title: string;
  stage: string;
  targetDate: Date | string | null;
}

interface RoadmapManagerProps {
  initialItems: RoadmapItemData[];
}

export function RoadmapManager({ initialItems }: RoadmapManagerProps) {
  const [items, setItems] = useState(initialItems);

  const createItem = async (formData: FormData) => {
    const response = await fetch("/api/roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.get("title"),
        stage: formData.get("stage"),
        targetDate: formData.get("targetDate") || null,
      }),
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Failed to create item");
      return;
    }

    setItems((prev) => [...prev, result.data].sort((a, b) => {
      const aDate = a.targetDate ? new Date(a.targetDate).getTime() : Infinity;
      const bDate = b.targetDate ? new Date(b.targetDate).getTime() : Infinity;
      return aDate - bDate;
    }));
    toast.success("Roadmap item added");
  };

  const deleteItem = async (id: string) => {
    const response = await fetch(`/api/roadmap/${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Failed to delete");
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success("Item removed");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Launch Milestone</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createItem(new FormData(e.currentTarget));
              e.currentTarget.reset();
            }}
            className="grid gap-4 md:grid-cols-3"
          >
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" placeholder="Beta launch" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stage">Stage</Label>
              <Input id="stage" name="stage" placeholder="MVP" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="targetDate">Target Date</Label>
              <Input id="targetDate" name="targetDate" type="date" />
            </div>
            <Button type="submit" className="md:col-span-3 w-fit">
              Add Milestone
            </Button>
          </form>
        </CardContent>
      </Card>

      {items.length === 0 ? (
        <EmptyState
          icon={Map}
          title="No roadmap items"
          description="Plan your launch milestones from MVP to scale."
        />
      ) : (
        <div className="relative space-y-4 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border">
          {items.map((item) => (
            <div key={item.id} className="relative pl-10">
              <div className="absolute left-2.5 top-3 h-3 w-3 rounded-full border-2 border-primary bg-background" />
              <Card>
                <CardContent className="flex items-center justify-between gap-4 pt-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{item.title}</p>
                      <Badge variant="outline">{item.stage}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Target: {formatDate(item.targetDate)}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteItem(item.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
