"use client";

import { useMemo, useState, useTransition } from "react";
import { MessageSquare, Search, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteFeedback } from "@/app/actions/deleteFeedback";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/layout/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/lib/utils";

export interface FeedbackItem {
  id: string;
  customerName: string;
  feedbackText: string;
  rating: number;
  createdAt: Date | string;
}

interface FeedbackManagerProps {
  initialFeedback: FeedbackItem[];
}

export function FeedbackManager({ initialFeedback }: FeedbackManagerProps) {
  const [items, setItems] = useState(initialFeedback);
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState("all");
  const [isPending, startTransition] = useTransition();
  const [rating, setRating] = useState("5");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.customerName.toLowerCase().includes(search.toLowerCase()) ||
        item.feedbackText.toLowerCase().includes(search.toLowerCase());
      const matchesRating =
        minRating === "all" ? true : item.rating >= Number(minRating);
      return matchesSearch && matchesRating;
    });
  }, [items, search, minRating]);

  const handleCreate = async (formData: FormData) => {
    const payload = {
      customerName: String(formData.get("customerName")),
      feedbackText: String(formData.get("feedbackText")),
      rating: Number(rating),
    };

    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Failed to add feedback");
      return;
    }

    setItems((prev) => [result.data, ...prev]);
    toast.success("Feedback added");
  };

  const handleDelete = (id: string) => {
    startTransition(async () => {
      const result = await deleteFeedback(id);
      if (!result.success) {
        toast.error(result.message || "Failed to delete");
        return;
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
      toast.success("Feedback deleted");
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Customer Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCreate(new FormData(e.currentTarget));
              e.currentTarget.reset();
            }}
            className="grid gap-4 md:grid-cols-2"
          >
            <div className="space-y-2">
              <Label htmlFor="customerName">Customer Name</Label>
              <Input id="customerName" name="customerName" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rating">Rating</Label>
              <Select value={rating} onValueChange={setRating}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <SelectItem key={rating} value={String(rating)}>
                      {rating} stars
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="feedbackText">Feedback</Label>
              <Textarea id="feedbackText" name="feedbackText" required />
            </div>
            <Button type="submit" className="md:col-span-2 w-fit">
              Add Feedback
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search feedback..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={minRating} onValueChange={setMinRating}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Min rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All ratings</SelectItem>
            <SelectItem value="5">5 stars</SelectItem>
            <SelectItem value="4">4+ stars</SelectItem>
            <SelectItem value="3">3+ stars</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No feedback yet"
          description="Collect customer insights to guide your product roadmap."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex items-start justify-between gap-4 pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{item.customerName}</p>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.feedbackText}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(item.createdAt)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={isPending}
                  onClick={() => handleDelete(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
