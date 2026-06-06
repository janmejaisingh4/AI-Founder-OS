"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { updateTaskStatus } from "@/app/actions/updateTask";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/lib/utils";

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  priority: string;
  status: string;
  dueDate: Date | string | null;
}

const columns = [
  { id: "todo", title: "Todo" },
  { id: "in_progress", title: "In Progress" },
  { id: "done", title: "Done" },
] as const;

type ColumnId = (typeof columns)[number]["id"];

interface TasksKanbanProps {
  initialTasks: TaskItem[];
}

function TaskCard({ task, onDelete }: { task: TaskItem; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="rounded-lg border border-border bg-card p-3 shadow-sm"
    >
      <div className="flex items-start gap-2">
        <button
          className="mt-0.5 cursor-grab text-muted-foreground"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <div className="flex-1 space-y-2">
          <p className="text-sm font-medium">{task.title}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant={
                task.priority === "high"
                  ? "destructive"
                  : task.priority === "medium"
                    ? "warning"
                    : "secondary"
              }
            >
              {task.priority}
            </Badge>
            {task.dueDate && (
              <span className="text-xs text-muted-foreground">
                Due {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={() => onDelete(task.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function TasksKanban({ initialTasks }: TasksKanbanProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const activeTask = tasks.find((task) => task.id === activeId);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const taskId = String(active.id);
    const overId = String(over.id);
    const newStatus = columns.some((col) => col.id === overId)
      ? (overId as ColumnId)
      : (tasks.find((task) => task.id === overId)?.status as ColumnId);

    if (!newStatus) return;

    const task = tasks.find((item) => item.id === taskId);
    if (!task || task.status === newStatus) return;

    setTasks((prev) =>
      prev.map((item) =>
        item.id === taskId
          ? { ...item, status: newStatus, completed: newStatus === "done" }
          : item
      )
    );

    const result = await updateTaskStatus(taskId, newStatus);
    if (!result.success) {
      toast.error(result.message || "Failed to move task");
      setTasks(initialTasks);
    }
  };

  const [priority, setPriority] = useState("medium");

  const createTask = async (formData: FormData) => {
    const title = String(formData.get("title") || "");

    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, priority, status: "todo" }),
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Failed to create task");
      return;
    }

    setTasks((prev) => [result.data, ...prev]);
    toast.success("Task created");
  };

  const deleteTask = async (id: string) => {
    const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Failed to delete task");
      return;
    }
    setTasks((prev) => prev.filter((task) => task.id !== id));
    toast.success("Task deleted");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Task</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createTask(new FormData(e.currentTarget));
              e.currentTarget.reset();
            }}
            className="flex flex-col gap-4 sm:flex-row sm:items-end"
          >
            <div className="flex-1 space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" placeholder="Ship MVP landing page" required />
            </div>
            <div className="w-full space-y-2 sm:w-40">
              <Label>Priority</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit">
              <Plus className="mr-1 h-4 w-4" />
              Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {columns.map((column) => {
            const columnTasks = tasks.filter((task) => task.status === column.id);
            return (
              <Card key={column.id} className="bg-muted/20">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between text-sm">
                    {column.title}
                    <Badge variant="secondary">{columnTasks.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <SortableContext
                    items={columnTasks.map((task) => task.id)}
                    strategy={verticalListSortingStrategy}
                    id={column.id}
                  >
                    <div
                      className="min-h-[200px] space-y-3"
                      data-column={column.id}
                    >
                      {columnTasks.map((task) => (
                        <TaskCard key={task.id} task={task} onDelete={deleteTask} />
                      ))}
                    </div>
                  </SortableContext>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
              <p className="text-sm font-medium">{activeTask.title}</p>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
