import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useRef, useState } from "react";
import Nav from "./components/Nav";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import BookPage from "./pages/BookPage";
import TrackPage from "./pages/TrackPage";
import ConfirmPage from "./pages/ConfirmPage";
import ProductsPage from "./pages/ProductsPage";
import OwnerDashboard from "./pages/owner/OwnerDashboard";

export default function App() {
  const [toast, setToast] = useState({ msg: "", visible: false });
  const toastTimer = useRef(null);

  const showToast = (msg, duration = 3000) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), duration);
  };

  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/book" element={<BookPage showToast={showToast} />} />
        <Route path="/track" element={<TrackPage showToast={showToast} />} />
        <Route path="/confirm" element={<ConfirmPage />} />
        <Route path="/products" element={<ProductsPage showToast={showToast} />} />
        <Route path="/owner" element={<OwnerDashboard showToast={showToast} />} />
      </Routes>
      <Toast message={toast.msg} visible={toast.visible} />
    </BrowserRouter>
  );
}
