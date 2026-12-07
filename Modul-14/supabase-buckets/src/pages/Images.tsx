import { useNavigate } from "react-router-dom";
import { Button } from "../../@/components/ui/button";
import { supabase } from "../lib/supabase";

function Images() {
  const navigate = useNavigate();
  async function handleLogout() {
    const { data } = await supabase.auth.getUser();

    console.log(data.user);
    await supabase.auth.signOut();
    navigate("/");
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 p-6">
      <h1>Bilder</h1>
      <Button onClick={handleLogout}>Abmelden</Button>
    </div>
  );
}

export default Images;
