import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Common/Navbar";

import { AuthProvider } from "./Components/Context/Authcontext";
import Protected from "./Components/Context/Protected";

import Home from "./Components/Home";
import About from "./Components/About";
import Destinations from "./Components/Destinations";
import Stories from "./Components/Stories";
import Gallery from "./Components/Gallery";
import Register from "./Components/Pages/Register";
import Profile from "./Components/Pages/profile";
import  Journal  from "./Components/Services/Journal";
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/register" element={<Register />} />
          <Route path="/journal" element={<Journal/>} />

          {/* 🔐 Protected */}
          <Route
            path="/profile"
            element={
              <Protected>
                <Profile />
              </Protected>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}