import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/Login";
import HomePage from "./pages/HomePage";
import ProtectedLayout from "./components/ProtectedLayout";
import Navbar from "./components/Navbar";

const WidgetRouter = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default WidgetRouter;
