import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types/database.types";
import { Button } from "../@/components/ui/button";
const supabase = createClient<Database>(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_TOKEN);
type Demo = Database["public"]["Tables"]["test-demo"]["Row"];
function App() {
  const [data, setData] = useState<Demo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase.from("test-demo").select("*");
      if (error) setError(error.message);
      else setData(data);
      setLoading(false);
    }
    void fetchData();
  }, []);
  if (loading) return <p className="text-4xl">Lade Daten...</p>;
  if (error) return <p>Fehler: {error}</p>;
  return (
    <pre className="text-xl text-red-300">
      {JSON.stringify(data, null, 2)}
      <Button>hallo</Button>
    </pre>
  );
}
export default App;
