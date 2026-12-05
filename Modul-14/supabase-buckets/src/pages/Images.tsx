import { useNavigate } from "react-router-dom";
import { Button } from "../../@/components/ui/button";

function Images() {
  const navigate = useNavigate();
  async function handleLogout() {
    await supabase.auth.singOut();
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
