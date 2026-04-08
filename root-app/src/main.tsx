import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
// import App from "./App.tsx";
import "./index.css";
import Routes from "./Routes.tsx";

createRoot(document.getElementById("root")!).render(
  <>
    <BrowserRouter>
      <Routes />
      {/* <App /> */}
    </BrowserRouter>
  </>,
);
