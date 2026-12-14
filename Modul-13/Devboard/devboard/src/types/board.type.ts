import type { Database } from "./supabase";

export interface BoardLocalStorage {
  id: string;
  title: string;
  tasks: Task[];
}

export type Board = Database["public"]["Tables"]["boards"]["Row"] & { tasks: Database["public"]["Tables"]["tasks"]["Row"][] };

export interface Task {
  id: string;
  title: string;
  column: "ToDo" | "Progress" | "Done";
  assignedTo?: string;
  description?: string;
  deadLine?: string;
}

export type UpdateBoard = Database["public"]["Tables"]["boards"]["Row"]; // oder so geht auch und ist besser --> export type UpdateBoard = Database["public"]["Tables"]["boards"]["Update"]
