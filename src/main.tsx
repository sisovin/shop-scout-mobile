import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import "./index.css";

const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <App />,
            children: [{ index: true, element: <Index /> }],
        },
        { path: "*", element: <NotFound /> },
    ],
    {
        future: {
            // Now using React Router v7 - all future flags should be supported
            v7_startTransition: true,
            v7_relativeSplatPath: true,
            v7_fetcherPersist: true,
            v7_normalizeFormMethod: true,
            v7_partialHydration: true,
            v7_skipActionErrorRevalidation: true
        }
    }
);

createRoot(document.getElementById("root")!).render(
    <RouterProvider router={router} />
);
