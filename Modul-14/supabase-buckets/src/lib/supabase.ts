import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/database.types";

export const supabase = createClient<Database>(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_TOKEN);

export async function uploadFile(file: File) {
  const { data, error } = await supabase.storage.from("images").upload(file.name, file, { upsert: true });
  if (error) {
    console.error("Upload error:", error);
  } else {
    console.log("File uploaded successfully:", data);
  }
}
