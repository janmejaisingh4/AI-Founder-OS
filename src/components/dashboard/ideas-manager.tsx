"use client";

import { useMemo, useState, useTransition } from "react";
import { Archive, Lightbulb, Pencil, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createIdea } from "@/app/actions/createIdea";
import { Badge } from "@/components/ui/badge";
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
import { generateBusinessPlan } from "@/components/dashboard/ai-plan-dialog";

export interface IdeaItem {
  id: string;
  title: string;
  description: string | null;
  status: string;
  createdAt: Date | string;
}

interface IdeasManagerProps {
  initialIdeas: IdeaItem[];
}

export function IdeasManager({ initialIdeas }: IdeasManagerProps) {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isPending, startTransition] = useTransition();

  const filteredIdeas = useMemo(() => {
    return ideas.filter((idea) => {
      const matchesSearch =
        idea.title.toLowerCase().includes(search.toLowerCase()) ||
        (idea.description?.toLowerCase().includes(search.toLowerCase()) ?? false);
      const matchesStatus =
        statusFilter === "all" ? true : idea.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [ideas, search, statusFilter]);

  const handleCreate = (formData: FormData) => {
    startTransition(async () => {
      const result = await createIdea(formData);
      if (!result.success || !result.data) {
        toast.error(result.message || "Failed to create idea");
        return;
      }
      setIdeas((prev) => [result.data as IdeaItem, ...prev]);
      toast.success("Idea created");
    });
  };

  const updateIdea = async (id: string, data: Partial<IdeaItem>) => {
    const response = await fetch(`/api/ideas/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Update failed");
      return;
    }
    setIdeas((prev) => prev.map((idea) => (idea.id === id ? result.data : idea)));
    toast.success("Idea updated");
  };

  const deleteIdea = async (id: string) => {
    const response = await fetch(`/api/ideas/${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Delete failed");
      return;
    }
    setIdeas((prev) => prev.filter((idea) => idea.id !== id));
    toast.success("Idea deleted");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create Startup Idea</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleCreate} className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" placeholder="AI-powered founder copilot" required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe the problem and your unique insight..."
              />
            </div>
            <Button type="submit" disabled={isPending} className="md:col-span-2 w-fit">
              {isPending ? "Creating..." : "Add Idea"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search ideas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredIdeas.length === 0 ? (
        <EmptyState
          icon={Lightbulb}
          title="No ideas yet"
          description="Capture your first startup idea to start building your pipeline."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredIdeas.map((idea) => (
            <Card key={idea.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-base">{idea.title}</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(idea.createdAt)}
                  </p>
                </div>
                <Badge variant={idea.status === "active" ? "success" : "secondary"}>
                  {idea.status}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {idea.description || "No description provided."}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      updateIdea(idea.id, {
                        status: idea.status === "active" ? "archived" : "active",
                      })
                    }
                  >
                    <Archive className="mr-1 h-3 w-3" />
                    {idea.status === "active" ? "Archive" : "Restore"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => generateBusinessPlan(idea.title, idea.description)}
                  >
                    <Pencil className="mr-1 h-3 w-3" />
                    AI Plan
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteIdea(idea.id)}
                  >
                    <Trash2 className="mr-1 h-3 w-3" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
