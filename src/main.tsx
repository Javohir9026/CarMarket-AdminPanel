import { createRoot } from "react-dom/client";
import "./index.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Cars from "./components/cars";
import Create from "./components/create";
import { ToastContainer } from "react-toastify";
import Delete from "./components/Delete";

createRoot(document.getElementById("root")!).render(
  <Router>
    <div className="max-w-screen-xl mx-auto px-4">
      <Navbar />
      <Routes>
        <Route path="/" element={<Cars/>} />
        <Route path="/create" element={<Create/>} />
        <Route path="/delete" element={<Delete/>} />
      </Routes>
      <ToastContainer/>
    </div>
  </Router>
);
