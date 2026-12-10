import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "@/pages/Login";
import Images from "@/pages/Images";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/images" element={<Images />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
