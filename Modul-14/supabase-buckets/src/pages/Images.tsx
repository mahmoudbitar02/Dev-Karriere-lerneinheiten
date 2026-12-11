import { useNavigate } from "react-router-dom";
import { Button } from "../../@/components/ui/button";
import { useEffect, useState } from "react";
import { fetchFiles, supabase, uploadFile } from "../lib/supabase";
import { Input } from "../../@/components/ui/input";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../@/components/ui/dialog";

import type { Database } from "../types/database.types";

type Demo = Database["public"]["Tables"]["test-demo"]["Row"];

function Images() {
  const navigate = useNavigate();
  const [data, setData] = useState<Demo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pictureUrls, setPictureUrls] = useState<string[]>([]);

  async function fetchPictures() {
    const fileurls = await fetchFiles();

    setPictureUrls(fileurls);
  }

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase.from("test-demo").select("*");
      if (error) setError(error.message);
      else setData(data);

      setLoading(false);
    }
    fetchData();
    fetchPictures();
  }, []);

  if (loading) return <p className="text-4xl">Lade Daten...</p>;
  if (error) return <p>Fehler: {error}</p>;

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/");
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log(event.target.files);
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);
    }
  }

  function handleUpload() {
    console.log("Upload clicked");

    if (file) {
      uploadFile(file)
        .then(() => {
          fetchPictures();
          setFile(null);
        })
        .catch((error) => {
          console.error("Error uploading file:", error);
        });
    }
  }

  return (
    <>
      <div className="mx-auto flex max-w-2xl flex-col gap-4 p-6">
        <h1>Bilder</h1>
        <div>
          <Input type="file" accept="image/*" onChange={handleFileChange} placeholder="Bild auswählen" />
          <Button disabled={!file} onClick={handleUpload}>
            Hochladen
          </Button>
        </div>
        {pictureUrls.map((url, key) => (
          <div key={key}>
            <img src={`${url}`} alt={url} />
          </div>
        ))}
        <Button variant="default" onClick={handleLogout}>
          Abmelden
        </Button>
      </div>

      <div>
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
      </div>

      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our servers.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default Images;
