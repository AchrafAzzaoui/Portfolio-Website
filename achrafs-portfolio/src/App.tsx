import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import SiteShell from "./components/layout/SiteShell";
import Home from "./routes/Home";
import { About, NotFound, Resume } from "./routes/Pages";
import Work from "./routes/Work";
import Writing from "./routes/Writing";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteShell />,
    HydrateFallback: () => <p role="status" className="p-gutter">Loading page…</p>,
    children: [
      { index: true, element: <Home /> },
      { path: "work", caseSensitive: true, element: <Work /> },
      {
        path: "work/:slug",
        caseSensitive: true,
        lazy: async () => ({ Component: (await import("./routes/Detail")).WorkDetail }),
      },
      { path: "writing", caseSensitive: true, element: <Writing /> },
      {
        path: "writing/:slug",
        caseSensitive: true,
        lazy: async () => ({ Component: (await import("./routes/Detail")).WritingDetail }),
      },
      { path: "about", caseSensitive: true, element: <About /> },
      { path: "resume", caseSensitive: true, element: <Resume /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
