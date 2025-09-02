import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen.js";
import "./index.css";
import "./i18n";
import { PageProvider } from "./context/PageContext.jsx";
const router = createRouter({ routeTree });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Suspense fallback={<div>Loading translations...</div>}>
      <PageProvider>
        <RouterProvider router={router} />
      </PageProvider>
    </Suspense>
  </StrictMode>
);
