import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import type { Database } from "./types/database.types";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "@/pages/Login";
import Images from "@/pages/Images";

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
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/images" element={<Images />} />
        </Routes>
      </BrowserRouter>
      <h1 className="text-red-300">Meine Supabase-Daten</h1>

      <table>
        <thead>
          <tr className="text-green-700">
            <th>ID</th>
            <th>Created At</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>
          {data?.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.created_at}</td>
              <td>{item.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export default App;
