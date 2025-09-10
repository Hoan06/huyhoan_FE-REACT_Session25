import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { routers } from "./routers/routers";
// import { BrowserRouter } from "react-router-dom";
// import App from "./App";
// import { RouterProvider } from "react-router-dom";
// import { routers } from "./routers/routers";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routers}></RouterProvider>
    {/* <BrowserRouter>
      <App></App>
    </BrowserRouter> */}
  </StrictMode>
);
