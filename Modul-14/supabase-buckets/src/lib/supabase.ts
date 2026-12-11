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

export async function fetchFiles() {
  const { data, error } = await supabase.storage.from("images").list();
  if (error) {
    console.error("Error fetching files:", error);
    return [];
  } else {
    console.log("Files fetched successfully:", data);
    const signedUrls = data.map(async (file) => {
      const { data, error } = await supabase.storage.from("images").createSignedUrl(file.name, 3600);
      if (data) {
        console.log("Signed URL created successfully:", data.signedUrl);
        return data.signedUrl;
      }
      if (error) {
        console.error("Error creating signed URL:", error);
        return "";
      }
      return "";
    });
    return Promise.all(signedUrls);
  }
}
