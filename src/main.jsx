import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import routes from "./app/routes/routes.jsx";
import { AuthProvider } from "./feature/auth/context/AuthContext.jsx";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./shared/lib/queryClient.js";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";



createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <ReactQueryDevtools initialIsOpen={false} />
    <AuthProvider>
      <RouterProvider router={routes}></RouterProvider>,
    </AuthProvider>
  </QueryClientProvider>,
);
