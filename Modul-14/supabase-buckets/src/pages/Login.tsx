import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../@/components/ui/button";
import { supabase } from "@/lib/supabase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    console.log(data);

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    navigate("/images");
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 p-6">
      <h1 className="text-2xl font-bold">Login</h1>

      <input type="email" placeholder="E-Mail" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded border p-2" />

      <input type="password" placeholder="Passwort" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded border p-2" />

      {error && <p className="text-red-500">{error}</p>}

      <Button onClick={handleLogin} disabled={loading}>
        {loading ? "Anmelden..." : "Anmelden"}
      </Button>
    </div>
  );
}

export default Login;
