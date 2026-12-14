import type { Database } from "./supabase";

export interface BoardLocalStorage {
  id: string;
  title: string;
  tasks: Task[];
}

export type Board = Database["public"]["Tables"]["boards"]["Row"] & { tasks: Database["public"]["Tables"]["tasks"]["Row"][] };

export type Task = Database["public"]["Tables"]["tasks"]["Row"] & { column: "ToDo" | "Progress" | "Done" };

export type CreateTask = Omit<Task, "id" | "created_at">;

// export interface Task {
//   id: string;
//   title: string;
//   column: "ToDo" | "Progress" | "Done";
//   assignedTo?: string;
//   description?: string;
//   deadLine?: string;
// }

export type UpdateBoard = Database["public"]["Tables"]["boards"]["Row"]; // oder so geht auch und ist besser --> export type UpdateBoard = Database["public"]["Tables"]["boards"]["Update"]
