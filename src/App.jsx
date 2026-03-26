import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Common/Navbar";
import Home from "./Components/Home";
import Destinations from "./Components/Destinations";
import Stories from "./Components/Stories";
import Gallery from "./Components/Gallery";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>

    </BrowserRouter>
  );
}