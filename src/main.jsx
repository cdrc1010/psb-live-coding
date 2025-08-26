import { createRoot } from "react-dom/client";
import "./index.css";
import WidgetRouter from "./WidgetRouter";
import AuthContextProvider from "./provider/AuthContextProvider";

createRoot(document.getElementById("root")).render(
  <AuthContextProvider>
    <WidgetRouter />
  </AuthContextProvider>
);
