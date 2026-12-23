import type { Database } from "./supabase";

export interface BoardLocalStorage {
  id: string;
  title: string;
  tasks: Task[];
}

export type Board = Database["public"]["Tables"]["boards"]["Row"] & { tasks: Task[] };

export type Task = Database["public"]["Tables"]["tasks"]["Row"] & { column: "ToDo" | "Progress" | "Done" };
// export type Task = Database["public"]["Tables"]["tasks"]["Row"] & { column: "ToDo" | "Progress" | "Done" };

export type CreateTask = Database["public"]["Tables"]["tasks"]["Insert"];
export type UpdateTask = Database["public"]["Tables"]["tasks"]["Update"];

// export interface Task {
//   id: string;
//   title: string;
//   column: "ToDo" | "Progress" | "Done";
//   assignedTo?: string;
//   description?: string;
//   deadLine?: string;
// }

export type UpdateBoard = Database["public"]["Tables"]["boards"]["Update"];
